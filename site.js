const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const page = document.body.dataset.page, params = new URLSearchParams(location.search);
const phones = ['9811566677', '9849151031'];
const calls = () => phones.map(p => `<a class="btn alt" href="tel:${p}">Call ${p}</a>`).join(' ');
const links = [['index','Home'],['products','Products'],['categories','Categories'],['about','About'],['contact','Contact']];

document.body.insertAdjacentHTML('afterbegin', `<header><div class="wrap">
<a class="brand" href="index.html"><img src="assets/logo.png" alt="">Arambha Printers</a>
<button id="menu" class="btn alt" aria-expanded="false">Menu</button>
<nav>${links.map(([f,t]) => `<a class="${f===page?'on':''}" href="${f}.html">${t}</a>`).join('')}</nav></div></header>`);
document.body.insertAdjacentHTML('beforeend', `<footer><div class="wrap"><p><b>Arambha Printers</b><br>Mid-Baneshwor, Kathmandu, Nepal</p><div class="row">${calls()}</div></div></footer>`);
$('#menu').onclick = e => e.target.setAttribute('aria-expanded', $('nav').classList.toggle('open'));

let db;
const run = async q => { const r = await q; if (r.error) throw r.error; return r; };
const published = (opts) => db.from('products').select('*, categories(name)', opts).eq('is_published', true);
const categories = async () => (await run(db.from('categories').select('*').order('name'))).data;
const pic = p => p.image_url ? `<img src="${esc(p.image_url)}" alt="${esc(p.name)}" loading="lazy">` : '<div class="ph"></div>';
const price = p => p.price != null ? `<div class="price">Rs. ${Number(p.price).toLocaleString('en-IN')}</div>` : '';
const grid = (list, empty='No products to show yet. Call us and tell us what you need printed.') => list.length
  ? `<div class="grid">${list.map(p => `<a class="card" href="product.html?id=${p.id}">${pic(p)}
    <h3>${esc(p.name)}</h3><div class="tag">${esc(p.categories?.name)}</div><p>${esc(p.description)}</p>${price(p)}<b>View details</b></a>`).join('')}</div>`
  : `<p>${empty}</p>`;
const catGrid = list => list.length ? `<div class="grid">${list.map(c => `<a class="card" href="products.html?category=${c.id}"><h3>${esc(c.name)}</h3><p>${esc(c.description)}</p></a>`).join('')}</div>` : '<p>No categories yet.</p>';
const services = `<div class="grid">${[['Graphic design','Layouts and artwork prepared for print.'],['Digital printing','Short runs with quick turnaround.'],['Offset printing','Consistent quality for large quantities.'],['Office branding','Business cards, stationery and other essentials.']]
  .map(([a,b]) => `<div class="card"><h3>${a}</h3><p>${b}</p></div>`).join('')}</div>`;

const pages = {
  async home() {
    const hero = `<section class="hero"><div><h1>Your Vision, Our Printing.</h1><p>Creative Design. Quality Printing. Professional Results.</p>
      <p>We are a design and printing hub in Mid-Baneshwor, Kathmandu.</p><a class="btn" href="products.html">Explore Our Products</a></div><img src="assets/logo.png" alt="Arambha Printers logo"></section>`;
    const rest = `<h2>Our services</h2>${services}<h2>Why choose Arambha Printers?</h2><p>Quick turnaround, professional design help and both digital and offset printing in one place.</p>
      <h2>Talk to us</h2><div class="row">${calls()}</div>`;
    $('#app').innerHTML = hero + rest;
    const [f, l, c] = await Promise.all([run(published().eq('is_featured', true).limit(4)), run(published().order('created_at',{ascending:false}).limit(4)), categories()]);
    $('#app').innerHTML = hero + `<h2>Featured products</h2>${grid(f.data)}<h2>New products</h2>${grid(l.data)}<h2>Popular categories</h2>${catGrid(c.slice(0,8))}` + rest;
  },
  async products() {
    const cats = await categories(), size = 12; let n = 0, ticket = 0, timer;
    $('#app').innerHTML = `<h1>Products</h1><div class="row"><input id="q" type="search" placeholder="Search products" aria-label="Search products">
      <select id="cat" aria-label="Category"><option value="">All Products</option>${cats.map(c => `<option value="${c.id}">${esc(c.name)}</option>`).join('')}</select>
      <select id="sort" aria-label="Sort"><option value="created_at.desc">Newest</option><option value="name.asc">Name A–Z</option><option value="price.asc">Price: low to high</option><option value="price.desc">Price: high to low</option></select></div>
      <div id="list" style="margin-top:20px"></div><p class="row"><button class="btn alt" id="prev">Previous</button><span id="num"></span><button class="btn alt" id="next">Next</button></p>`;
    $('#cat').value = params.get('category') || '';
    const load = async () => {
      const mine = ++ticket; $('#list').textContent = 'Loading…';
      const [col, dir] = $('#sort').value.split('.'), term = $('#q').value.trim().replace(/[%_\\]/g,'');
      let q = published({count:'exact'}).order(col,{ascending:dir==='asc', nullsFirst:false}).order('id').range(n*size, n*size+size-1);
      if ($('#cat').value) q = q.eq('category_id', $('#cat').value);
      if (term) q = q.ilike('name', `%${term}%`);
      try { const r = await run(q); if (mine !== ticket) return;
        $('#list').innerHTML = grid(r.data, 'No matching products. Try another search or category.');
        $('#num').textContent = `Page ${n+1} of ${Math.max(1, Math.ceil(r.count/size))}`;
        $('#prev').disabled = !n; $('#next').disabled = (n+1)*size >= r.count;
      } catch { $('#list').textContent = 'Could not load products. Check your connection and refresh.'; }
    };
    $('#q').oninput = () => { clearTimeout(timer); timer = setTimeout(() => { n=0; load(); }, 300); };
    $('#cat').onchange = $('#sort').onchange = () => { n=0; load(); };
    $('#prev').onclick = () => { n--; load(); }; $('#next').onclick = () => { n++; load(); };
    await load();
  },
  async product() {
    const id = params.get('id');
    const p = id && (await run(published().eq('id', id).maybeSingle())).data;
    if (!p) return $('#app').innerHTML = '<p>This product is not available. <a href="products.html">See all products</a></p>';
    const rel = p.category_id ? (await run(published().eq('category_id', p.category_id).neq('id', p.id).limit(4))).data : [];
    document.title = `${p.name} | Arambha Printers`;
    $('#app').innerHTML = `<div class="two"><div class="card">${pic(p)}</div><div><h1>${esc(p.name)}</h1><div class="tag">${esc(p.categories?.name)}</div>${price(p)}
      <p style="white-space:pre-line">${esc(p.description)}</p><p style="white-space:pre-line">${esc(p.extra_info)}</p><a class="btn" href="tel:${phones[0]}">Call to Enquire</a></div></div>
      <h2>Related products</h2>${grid(rel, 'No related products yet.')}`;
  },
  async categories() { $('#app').innerHTML = `<h1>Categories</h1>${catGrid(await categories())}`; },
  about() { $('#app').innerHTML = `<h1>About us</h1><p>Arambha Printers is a design and printing hub in Mid-Baneshwor, Kathmandu. We help businesses and individuals with graphic design, printing and office branding essentials.</p>
    <h2>Our printing services</h2>${services}<h2>Our commitment</h2><p>We care about quality printing, quick turnaround and customers who leave satisfied.</p>`; },
  contact() { $('#app').innerHTML = `<h1>Contact us</h1><div class="two"><div><h3>Arambha Printers</h3><p>Mid-Baneshwor, Kathmandu, Nepal.</p><div class="row">${calls()}</div>
    <p><a href="https://www.google.com/maps/search/?api=1&query=Mid-Baneshwor,Kathmandu">Open in Google Maps</a></p></div>
    <iframe title="Map of Mid-Baneshwor" loading="lazy" src="https://www.google.com/maps?q=Mid-Baneshwor,Kathmandu&output=embed"></iframe></div>`; }
};

(async () => {
  const name = page === 'index' ? 'home' : page;
  try {
    if (!['about','contact'].includes(name)) {
      if (CONFIG.url.includes('YOUR-PROJECT')) throw new Error('setup');
      db = supabase.createClient(CONFIG.url, CONFIG.key);
    }
    await pages[name]();
  } catch (e) {
    const msg = e.message === 'setup' ? 'Add your Supabase URL and key in js/config.js to show products.' : 'Could not load products. Please refresh.';
    if ($('#app').textContent === 'Loading…') $('#app').innerHTML = `<h1>Arambha Printers</h1><p>${msg}</p><div class="row">${calls()}</div>`;
    else $('#app').insertAdjacentHTML('afterbegin', `<p role="alert">${msg}</p>`);
  }
})();
