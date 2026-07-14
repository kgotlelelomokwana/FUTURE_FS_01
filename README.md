# FUTURE_FS_01 — Personal Professional Portfolio

A single-page portfolio website with smooth-scrolling section navigation and a dedicated `/resume` route.

## Tech Stack

- **Framework:** TanStack Start (React 19 + Vite 7)
- **Styling:** Tailwind CSS v4 + shadcn/ui
- **Routing:** TanStack Router (file-based)
- **Package Manager:** Bun

## Project Structure

```
FUTURE_FS_01/
├── public/                  # Static assets (resume.pdf, favicon, images)
├── src/
│   ├── components/          # Reusable UI components
│   │   └── Nav.tsx          # Sticky nav with active links
│   ├── routes/              # TanStack file-based routes
│   │   ├── __root.tsx       # Root layout (head meta, providers)
│   │   ├── index.tsx        # Home page sections
│   │   └── resume.tsx       # /resume page
│   ├── styles.css           # Tailwind theme + global styles
│   └── router.tsx           # Router configuration
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## Getting Started in VS Code

1. **Clone your repository**

   ```bash
   git clone https://github.com/YOUR_USERNAME/FUTURE_FS_01.git
   cd FUTURE_FS_01
   ```

2. **Install dependencies**

   ```bash
   bun install
   ```

   > If you don't have Bun, install it from [bun.sh](https://bun.sh) or run `npm install` instead.

3. **Start the dev server**

   ```bash
   bun dev
   ```

4. **Open in VS Code**

   ```bash
   code .
   ```

   Then visit `http://localhost:3000` (or the port shown in the terminal).

## Customization Checklist

- [ ] Replace "Your Name" in `src/routes/index.tsx` and `src/routes/resume.tsx`
- [ ] Update the bio text in the Home and About sections
- [ ] Add your real skills to the Skills grid
- [ ] Replace project placeholders with your own projects + links
- [ ] Update the email in the Contact section
- [ ] Add your real work experience and education in `src/routes/resume.tsx`
- [ ] Replace `public/resume.pdf` with your actual resume PDF
- [ ] Update social links in the footer / hero
- [ ] Add a profile photo to `public/` and reference it
- [ ] Update `src/routes/__root.tsx` meta tags (title, description, og:image)

## Build & Deploy

```bash
bun run build
```

Deploy the `dist/` folder to **Netlify**, **Vercel**, or **GitHub Pages**.

## Live Demo

Add your deployed URL here once published.
