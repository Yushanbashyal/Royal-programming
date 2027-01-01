const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const app = $('#app');
const EMAIL_DOMAIN = '@arambhaprinters.local';
let db, cats = [], items = [], timer;

const toast = (msg, bad) => { const t = $('#toast'); t.textContent = msg; t.className = bad ? 'bad' : ''; t.hidden = false; clearTimeout(timer); timer = setTimeout(() => t.hidden = true, 5000); };
const run = async q => { const r = await q; if (r.error) throw r.error; return r.data; };
const act = async (fn, done, button) => {
  if (button) button.disabled = true;
  try { await fn(); if (done) toast(done); }
  catch (e) { toast(e.code === '23505' ? 'That name already exists.' : `Could not save: ${e.message}`, true); }
  finally { if (button) button.disabled = false; }
};

function loginPage() {
  app.innerHTML = `<img src="assets/logo.png" alt="Arambha Printers" width="160"><h1>Admin login</h1>
  <form id="login"><label>Username<input name="user" autocomplete="username" required></label>
  <label>Password<input name="pass" type="password" autocomplete="current-password" required></label>
  <button class="btn">Log in</button></form><p><a href="index.html">Back to website</a></p>`;
  $('#login').onsubmit = async e => {
    e.preventDefault(); const f = e.target, b = f.querySelector('button'); b.disabled = true;
    const u = f.user.value.trim().toLowerCase();
    const { error } = await db.auth.signInWithPassword({ email: u.includes('@') ? u : u + EMAIL_DOMAIN, password: f.pass.value });
    if (!error && (await db.rpc('is_admin')).data) return location.replace('dashboard.html');
    await db.auth.signOut(); b.disabled = false; toast('Login failed. Check your username, password and connection.', true);
  };
}

async function refresh() {
  [cats, items] = await Promise.all([run(db.from('categories').select('*').order('name')), run(db.from('products').select('*').order('created_at', { ascending: false }))]);
  const live = items.filter(p => p.is_published).length;
  $('#stats').innerHTML = [['Total products', items.length], ['Categories', cats.length], ['Published', live], ['Unpublished', items.length - live]]
    .map(([a, b]) => `<div class="card"><h2 style="margin:0">${b}</h2>${a}</div>`).join('');
  const chosen = $('#form').category_id.value;
  $('#form').category_id.innerHTML = options(chosen);
  drawProducts(); drawCats();
}
const options = id => '<option value="">No category</option>' + cats.map(c => `<option value="${c.id}" ${c.id === id ? 'selected' : ''}>${esc(c.name)}</option>`).join('');

function drawProducts() {
  const term = $('#find').value.toLowerCase();
  const list = items.filter(p => p.name.toLowerCase().includes(term));
  $('#products').innerHTML = list.map(p => `<div class="item" data-id="${p.id}">${p.image_url ? `<img src="${esc(p.image_url)}" alt="" loading="lazy">` : '<div class="ph"></div>'}
    <div><b>${esc(p.name)}</b> <span class="tag">${p.is_published ? 'Published' : 'Hidden'}${p.is_featured ? ', featured' : ''}</span>
    <div class="row"><select data-move aria-label="Category">${options(p.category_id)}</select><button class="btn alt" data-do="edit">Edit</button>
    <button class="btn alt" data-do="toggle">${p.is_published ? 'Unpublish' : 'Publish'}</button><button class="btn alt" data-do="delete">Delete</button></div></div></div>`).join('') || '<p>No products found. Tap “Add New Product”.</p>';
}
function drawCats() {
  $('#cats').innerHTML = cats.map(c => `<form class="row" data-id="${c.id}"><input name="name" value="${esc(c.name)}" aria-label="Name" required>
    <input name="description" value="${esc(c.description)}" placeholder="Description" aria-label="Description"><button class="btn alt">Save</button><button type="button" class="btn alt" data-del>Delete</button></form>`).join('');
}

// Shrinks phone photos before upload so pages load quickly.
async function upload(file) {
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) throw new Error('Choose a JPG, PNG or WEBP picture.');
  const bmp = await createImageBitmap(file), k = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
  const c = document.createElement('canvas'); c.width = bmp.width * k; c.height = bmp.height * k;
  const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(bmp, 0, 0, c.width, c.height);
  const blob = await new Promise(r => c.toBlob(r, 'image/jpeg', .85));
  const path = `${crypto.randomUUID()}.jpg`;
  await run(db.storage.from('products').upload(path, blob, { contentType: 'image/jpeg', cacheControl: '31536000' }));
  return db.storage.from('products').getPublicUrl(path).data.publicUrl;
}
const removeImage = async url => { const path = url?.split('/public/products/')[1]; if (path) await db.storage.from('products').remove([path]); };

function openForm(p) {
  const f = $('#form'); f.reset(); f.hidden = false; f.dataset.id = p?.id || '';
  if (p) { for (const k of ['name', 'description', 'extra_info', 'price']) f[k].value = p[k] ?? ''; f.is_featured.checked = p.is_featured; }
  f.category_id.value = p?.category_id || '';
  $('#preview').src = p?.image_url || ''; $('#preview').hidden = !p?.image_url;
  $('#formTitle').textContent = p ? 'Edit product' : 'Add new product';
  f.scrollIntoView();
}

async function dashboard() {
  const session = (await db.auth.getSession()).data.session;
  if (!session || !(await db.rpc('is_admin')).data) return location.replace('admin.html');
  app.innerHTML = `<div class="row"><h1>Dashboard</h1><a class="btn alt" href="index.html">View website</a><button class="btn alt" id="logout">Logout</button></div>
  <div class="grid" id="stats" style="grid-template-columns:1fr 1fr"></div><p><button class="btn" id="add">Add New Product</button></p>
  <form id="form" hidden><h2 id="formTitle"></h2>
    <label>Picture<input type="file" name="image" accept="image/jpeg,image/png,image/webp"></label><img id="preview" alt="Preview" hidden>
    <label>Product name<input name="name" required maxlength="120"></label>
    <label>Description<textarea name="description" rows="4" required></textarea></label>
    <label>Category<select name="category_id"></select></label>
    <label>Price in Rs. (optional)<input name="price" type="number" min="0" step="0.01"></label>
    <label>More information (optional)<textarea name="extra_info" rows="2"></textarea></label>
    <label class="check"><input type="checkbox" name="is_featured">Show as featured</label>
    <div class="row"><button class="btn" value="publish">Publish</button><button class="btn alt" value="draft">Save as hidden</button><button type="button" class="btn alt" id="cancel">Cancel</button></div></form>
  <h2>Manage products</h2><div class="row"><input id="find" type="search" placeholder="Search your products"></div><div id="products"></div>
  <h2>Manage categories</h2><form id="newCat" class="row"><input name="name" placeholder="New category name" required><button class="btn">Add category</button></form><div id="cats" style="margin-top:16px"></div>`;
  const form = $('#form');
  $('#logout').onclick = async () => { await db.auth.signOut(); location.replace('admin.html'); };
  $('#add').onclick = () => openForm();
  $('#cancel').onclick = () => form.hidden = true;
  $('#find').oninput = drawProducts;
  form.image.onchange = () => { const f = form.image.files[0]; if (f) { $('#preview').src = URL.createObjectURL(f); $('#preview').hidden = false; } };
  form.onsubmit = e => {
    e.preventDefault();
    const old = items.find(p => p.id === form.dataset.id), file = form.image.files[0], publish = e.submitter?.value !== 'draft';
    const name = form.elements.namedItem('name').value.trim(), description = form.description.value.trim();
    if (!name || !description) return toast('Enter a name and description.', true);
    if (!file && !old?.image_url) return toast('Choose a product picture.', true);
    const buttons = form.querySelectorAll('button'); buttons.forEach(b => b.disabled = true); toast('Saving…');
    act(async () => {
      const row = { name, description, extra_info: form.extra_info.value.trim() || null, category_id: form.category_id.value || null,
        price: form.price.value === '' ? null : Number(form.price.value), is_featured: form.is_featured.checked, is_published: publish };
      if (file) row.image_url = await upload(file);
      try { await run(old ? db.from('products').update(row).eq('id', old.id) : db.from('products').insert(row)); }
      catch (err) { await removeImage(row.image_url); throw err; }
      if (file && old) await removeImage(old.image_url);
      form.hidden = true; await refresh();
    }, publish ? 'Published.' : 'Saved as hidden.').finally(() => buttons.forEach(b => b.disabled = false));
  };
  $('#products').onclick = e => {
    const what = e.target.dataset.do; if (!what) return;
    const p = items.find(i => i.id === e.target.closest('.item').dataset.id);
    if (what === 'edit') return openForm(p);
    if (what === 'delete' && !confirm(`Delete “${p.name}” permanently?`)) return;
    act(async () => {
      if (what === 'delete') { await run(db.from('products').delete().eq('id', p.id)); await removeImage(p.image_url); if (form.dataset.id === p.id) form.hidden = true; }
      else await run(db.from('products').update({ is_published: !p.is_published }).eq('id', p.id));
      await refresh();
    }, what === 'delete' ? 'Product deleted.' : 'Visibility updated.', e.target);
  };
  $('#products').onchange = e => { if (e.target.matches('[data-move]')) act(async () => {
    await run(db.from('products').update({ category_id: e.target.value || null }).eq('id', e.target.closest('.item').dataset.id)); await refresh(); }, 'Category changed.'); };
  $('#newCat').onsubmit = e => { e.preventDefault(); const f = e.target; act(async () => {
    await run(db.from('categories').insert({ name: f.elements.namedItem('name').value.trim() })); f.reset(); await refresh(); }, 'Category added.', f.querySelector('button')); };
  $('#cats').onsubmit = e => { e.preventDefault(); const f = e.target; act(async () => {
    await run(db.from('categories').update({ name: f.elements.namedItem('name').value.trim(), description: f.description.value.trim() || null }).eq('id', f.dataset.id)); await refresh(); }, 'Category saved.'); };
  $('#cats').onclick = e => {
    if (!e.target.matches('[data-del]') || !confirm('Delete this category? Its products are kept, with no category.')) return;
    act(async () => { await run(db.from('categories').delete().eq('id', e.target.closest('form').dataset.id)); await refresh(); }, 'Category deleted.', e.target);
  };
  await refresh();
}

(async () => {
  try {
    if (CONFIG.url.includes('YOUR-PROJECT')) { app.innerHTML = '<p>First add your Supabase URL and key in js/config.js (see README.md).</p>'; return; }
    db = supabase.createClient(CONFIG.url, CONFIG.key);
    await (document.body.dataset.page === 'admin' ? loginPage() : dashboard());
  } catch (e) { toast(`Something went wrong: ${e.message}. Refresh to try again.`, true); }
})();
