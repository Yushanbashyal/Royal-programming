# Arambha Printers website
Plan: plain HTML/CSS/JS (no build step, works on any static host) + Supabase (database, auth, storage).

## Setup
1. Create a free project at supabase.com.
2. SQL Editor: paste and run `supabase/schema.sql`.
3. Authentication settings: turn OFF "Allow new users to sign up".
4. Authentication > Users > Add user: email `arambha@arambhaprinters.local`, a NEW strong password, auto-confirm on.
   (You log in with the username `arambha`.)
5. SQL Editor:
   `insert into admins select id from auth.users where email='arambha@arambhaprinters.local';`
6. Put the Project URL and anon/publishable key in `js/config.js`.

Static hosts need no environment variables here: these two values are public.

## Deploy
- GitHub Pages: upload the folder contents to a repository, then Settings > Pages > Deploy from branch > main / root.
- Netlify: drag the folder onto the Deploys area.
- Vercel: import the repository, framework preset "Other", no build command.

## Daily use
Open `your-site-address/admin.html`, log in, tap **Add New Product**, choose a photo, fill in the details, tap **Publish**.
Bookmark that page on your phone.

## Test after setup
Log in and out, publish a product, check it on the website, edit it, unpublish it, delete it, and add, rename and delete a category.

## GitHub Pages, step by step
1. Unzip. Create a public repository on github.com.
2. "Add file" > "Upload files": add everything inside the folder, keeping the subfolders (easiest on a computer). Commit.
3. Settings > Pages > Deploy from a branch > main, /(root) > Save.
4. Wait for the site address to appear, then open it.
