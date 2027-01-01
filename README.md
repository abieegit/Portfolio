# Muhammad Abdullah — Portfolio

Personal portfolio for Muhammad Abdullah, Software Engineer. The site is a Vite + React frontend with a Vercel serverless contact endpoint.

**Live sections:** hero, projects, certifications, experience, education, and contact.

## Stack

- React 19, TypeScript, Vite
- Tailwind CSS
- Three.js / React Three Fiber
- GSAP, Lenis
- Vercel serverless function for `/api/contact`

## Project structure

```text
api/                 Contact API and request guards
public/              Portrait, resume, project shots, certificates
scripts/             Production build helpers
src/
  components/        Page sections and UI
  data/content.ts    Profile, projects, certificates, experience
  App.tsx
  main.tsx
  style.css
index.html
vercel.json          Headers, CSP, and SPA/API routing
```

## Local development

```bash
npm ci
copy .env.example .env
```

Add a [Web3Forms](https://web3forms.com) access key to `.env`:

```bash
WEB3FORMS_ACCESS_KEY=your_key_here
```

Then start the app:

```bash
npm run dev
```

The site runs at [http://localhost:5180](http://localhost:5180).

## Production

```bash
npm run build
npm run preview
```

## Deploy

This project is meant to be deployed on Vercel only. The frontend and `/api/contact` ship together.

1. Import the GitHub repository in Vercel, or run `npx vercel`.
2. Keep the Vite defaults: build `npm run build`, output `dist`.
3. Set `WEB3FORMS_ACCESS_KEY` in the Vercel project environment variables.
4. Deploy.

Without that key, the site still loads. The contact form then falls back to the visitor’s email app.

## Contact

- Email: abiezofficial@gmail.com
- GitHub: [abieegit](https://github.com/abieegit)
- LinkedIn: [abdullahhz](https://linkedin.com/in/abdullahhz)
