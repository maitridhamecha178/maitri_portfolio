# Maitri Dhamecha – Portfolio (React + Vite)

## Run locally
    npm install
    npm run dev

Open the address shown in the terminal (usually http://localhost:5173).

## Build for production
    npm run build
    npm run preview

The `dist/` folder can be deployed to Netlify, Vercel or GitHub Pages.

## Contact form (Formspree)
1. Create a form in Formspree and set its destination to `maitridhamecha@gmail.com`.
2. Copy the form endpoint, which looks like `https://formspree.io/f/your-form-id`.
3. Create a `.env.local` file in the project root and add:

       VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/your-form-id

4. Restart the Vite dev server. Set the same variable in your deployment provider before deploying.

The form displays a thank-you message only after Formspree accepts the submission. The endpoint is public; do not put email passwords or private keys in frontend code.
