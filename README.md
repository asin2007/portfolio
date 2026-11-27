# Personal Portfolio - Asin Ashokan K

A responsive, multi-page personal portfolio built with **Next.js (App Router)** and **React**, styled with plain CSS.

**Live demo:** _add your Vercel link here after deploying_

## Features

- Pages: Home, About, Projects, Experience, Skills, Achievements, Contact
- Reusable components: Navbar, Footer, Button, ProjectCard, SectionTitle, ContactForm, ThemeToggle
- Content kept in `data/` files and rendered with `.map()` and props
- Dark and light theme, saved in `localStorage` and applied before first paint
- Contact form with validation (required fields, email format, minimum message length)
- Mobile menu, hover effects and a page-load animation (respects reduced motion)
- Responsive layouts for mobile, tablet and desktop

## Tech stack

Next.js, React, CSS, JavaScript, Lucide React, Git and GitHub, Vercel

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Make it yours

Everything personal is in the `data/` folder. Edit these files and the site updates:

| File | What to change |
| --- | --- |
| `data/profile.js` | Name, college, email, GitHub, LinkedIn, resume link |
| `data/projects.js` | Your projects (the three samples are placeholders) |
| `data/skills.js` | Your skills |
| `data/experience.js` | Internships and activities (samples are placeholders) |
| `data/achievements.js` | Certifications, awards, hackathons (samples are placeholders) |

Also update the paragraphs in `app/about/page.js`.

## Deploy to Vercel

```bash
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/asin2007/portfolio.git
git push -u origin main
```

Then go to https://vercel.com, choose **Add New > Project**, import the `portfolio` repository and press **Deploy**. Paste the live link at the top of this README.

## Folder structure

```
app/          pages and layout (App Router)
components/   reusable UI components
data/         content for each page
public/       static files (e.g. resume.pdf)
```

## Contact form

The form validates input in the browser and then opens the visitor's email app with the message filled in, so no backend is needed. To store messages instead, connect a service such as Formspree in `components/ContactForm.js`.
