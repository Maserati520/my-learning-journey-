# My Learning Journey

A personal website built with **Next.js App Router** that documents my learning journey through frontend, backend, and mobile development.

## Features

- Multi-page website with App Router
- Responsive design (mobile, tablet, desktop)
- Shared root layout with Navbar and Footer
- Nested Blog layout with sidebar and blog navigation
- Global Poppins font and custom color theme
- SEO metadata on every page
- Custom 404 Not Found page
- Blog loading states with `loading.tsx`
- Reusable `Button` component

## Technologies Used

- [Next.js 15](https://nextjs.org/) — App Router
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Poppins](https://fonts.google.com/specimen/Poppins) — Google Font
- [Vercel](https://vercel.com/) — Deployment

## Setup Instructions

```bash
# 1. Clone the repository
git clone https://github.com/<Maserati520>/my-learning-journey.git
cd my-learning-journey

# 2. Install dependencies
npm install

# 3. Run the development server
npm run dev

# 4. Open in browser
# http://localhost:3000
```

## Folder Structure

```
my-learning-journey/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout (Navbar, Footer, Font)
│   │   ├── page.tsx            # Home page  /
│   │   ├── globals.css         # Global styles & CSS variables
│   │   ├── not-found.tsx       # Custom 404 page
│   │   ├── about/
│   │   │   └── page.tsx        # About page  /about
│   │   ├── contact/
│   │   │   └── page.tsx        # Contact page  /contact
│   │   └── blog/
│   │       ├── layout.tsx      # Nested Blog layout (header + sidebar)
│   │       ├── page.tsx        # Blog landing  /blog
│   │       ├── loading.tsx     # Blog loading state
│   │       ├── frontend/
│   │       │   └── page.tsx    # Frontend blog  /blog/frontend
│   │       ├── backend/
│   │       │   └── page.tsx    # Backend blog  /blog/backend
│   │       └── mobile/
│   │           └── page.tsx    # Mobile blog  /blog/mobile
│   └── components/
│       ├── Navbar.tsx          # Responsive navigation bar
│       ├── Footer.tsx          # Site footer
│       └── Button.tsx          # Reusable Button component
├── public/
├── package.json
├── tsconfig.json
└── README.md
```

## Pages

| Route            | Page          |
| ---------------- | ------------- |
| `/`              | Home          |
| `/about`         | About Me      |
| `/contact`       | Contact       |
| `/blog`          | Blog Landing  |
| `/blog/frontend` | Frontend Blog |
| `/blog/backend`  | Backend Blog  |
| `/blog/mobile`   | Mobile Blog   |

## Color Theme

| Variable      | Value              | Usage                     |
| ------------- | ------------------ | ------------------------- |
| `--primary`   | `#6366f1` (Indigo) | Headings, links, buttons  |
| `--secondary` | `#f59e0b` (Amber)  | Tags, accents, highlights |

## Live Demo

[View on Vercel](https://my-learning-journey-iota.vercel.app/)
