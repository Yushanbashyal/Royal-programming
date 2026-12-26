# Royal Programming website

## Put it online (GitHub Pages)
Upload all files to a repository, then Settings → Pages → Deploy from branch → main / root.

## Orders and admin (Firebase, free tier)
1. Create a project, add a Web app, paste its config into `config.js`.
2. Enable Firestore and Email/Password sign-in. Add the user royalprogrammings@gmail.com with a NEW password and copy its User UID into `firestore.rules`.
3. Paste `firestore.rules` into Firestore → Rules and publish.
Until this is set up, the order form opens the visitor's email app.

## AI chat (optional)
Deploy `worker.js` on Cloudflare Workers, add the secret, set ORIGIN, and put the Worker URL in `config.js`.
API use is paid: set a spend limit and a rate limit. Without it, the chat is a simple keyword guide.
