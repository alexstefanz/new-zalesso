# zalesso.ro

Personal portfolio of **Alexandru Ștefan Zorilă**: web designer and developer with 9+ years of experience, 150+ websites and 30 online shops delivered.

**Live:** [zalesso.ro](https://zalesso.ro)

I designed and built this site myself, from layout and typography to the deployment on Apache hosting.

## Stack

- **React 18 + TypeScript**, built with **Vite**
- **Tailwind CSS** with **shadcn/ui** (Radix UI) components
- WebP images for the portfolio grid
- Contact form handled by a small **PHP** endpoint (`public/contact.php`) with input validation and header-injection protection
- `.htaccess` routing for the single-page build on cPanel hosting
- Netlify for preview deploys

## Structure

```
src/
  components/   Hero, About, Services, Experience, Projects, Clients, Contact, Footer
  components/ui shadcn/ui primitives
  pages/        Route-level pages
public/
  contact.php   Contact form mail handler
```

## Run locally

```bash
npm install
npm run dev      # development server
npm run build    # production build in dist/
npm test         # Vitest
```

## Contact

[zalesso.ro](https://zalesso.ro) · [LinkedIn](https://www.linkedin.com/in/alexandru-stefan-zorila-83091376)
