# My Blog — Chemistry · Strategy · Motivation

A clean, fast blog built with **Next.js** and deployable to **Vercel for free**.

---

## 🚀 Deploy to Vercel (Free)

### Step 1 — Push to GitHub
1. Create a free account at [github.com](https://github.com)
2. Create a new repository (e.g. `my-blog`)
3. Upload or push these files to it

### Step 2 — Deploy on Vercel
1. Go to [vercel.com](https://vercel.com) and sign up (free) with your GitHub account
2. Click **"Add New Project"**
3. Select your `my-blog` repository
4. Leave all settings as default — Vercel auto-detects Next.js
5. Click **Deploy** ✅

Your blog will be live at `https://my-blog-xyz.vercel.app` in ~60 seconds.

You can also add a **custom domain** for free in Vercel's settings.

---

## 🖊️ Writing New Posts

All posts live in the `/posts/` folder as Markdown files.

**To add a new post:**
1. Create a file like `posts/my-new-post.md`
2. Add the frontmatter at the top:

```markdown
---
title: "Your Post Title"
excerpt: "A short summary shown on the home page."
category: chemistry   # or: strategy | motivation
date: "2025-05-01"
readTime: "5 min"
featured: false       # set true to make it the big featured card
---

Your content here in **Markdown**...
```

3. Commit and push to GitHub — Vercel auto-rebuilds in seconds.

---

## ✏️ Customizing the Blog Name

Open `components/Layout.js` and change `"Your Blog"` to your actual blog name.

---

## 📁 Project Structure

```
my-blog/
├── posts/          ← Your articles (Markdown files)
├── pages/
│   ├── index.js    ← Home page
│   └── posts/
│       └── [slug].js  ← Individual article page
├── components/
│   └── Layout.js   ← Header & footer
├── styles/
│   └── globals.css ← All styling
├── lib/
│   └── posts.js    ← Reads and parses posts
└── package.json
```

---

## 🛠️ Run Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)
