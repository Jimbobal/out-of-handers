# The Out of Handers — Website

A modern, dark / art-deco rebuild of the band's web presence — built with **Next.js 16**, **Tailwind CSS v4**, and **TypeScript**.

> Feel the Swing. Move to the Beat.

## What's in the box

- One-page marketing site (`src/app/page.tsx`)
- Hero · Marquee · Bio · EP feature (Spotify embed) · Videos · Testimonial · Members · Lineups · Setlist (searchable) · Contact · Footer
- Brand-true palette: deep teal-black + warm gold + cream, derived from the band logo
- Art-deco type system: **Limelight** (display), **Playfair Display** (serif), **Cinzel** (caps labels), **Inter** (body)
- Static export — no server, no database, free to host anywhere

## Linked everywhere

- 🎧 [Spotify](https://open.spotify.com/artist/0RCfSINeAFphckCtSs3DUr)
- 🍎 [Apple Music EP](https://music.apple.com/gb/album/the-out-of-handers-ep/1883848527)
- 📺 [YouTube](https://www.youtube.com/@TheOutOfHandersBand/videos)
- 👍 [Facebook](https://www.facebook.com/TheOutofHandersBand/)
- 📷 [Instagram](https://instagram.com/theoutofhandersband)
- 🍋 [Lemonrock](https://lemonrock.com/outofhanders)
- 🐷 [GigPig](https://app.gigpig.uk/artists/profiles/4791)
- ✉️ Theoutofhanders@gmail.com

## Develop

```bash
npm install
npm run dev
```

Then visit [http://localhost:3000](http://localhost:3000).

## Deploy

Easiest path is **Vercel**:

1. Push this repo to GitHub (already done if you're reading this on github.com).
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Accept the defaults — Vercel auto-detects Next.js.
4. Click **Deploy**.

Other static hosts (Netlify, Cloudflare Pages, GitHub Pages with adapter) work too.

## Editing content

All copy, member list, social links, EP info and the full 64-song setlist live in **one file**:

```
src/lib/data.ts
```

Edit there, save, push — done.

To swap the band photo or logo, drop new files into `public/images/` with the same filenames.

## Stack

- [Next.js 16](https://nextjs.org) (App Router, Turbopack, RSC)
- [Tailwind CSS v4](https://tailwindcss.com)
- [TypeScript 5](https://www.typescriptlang.org)
- Hand-rolled SVG icon set (no icon library bloat)

---

© The Out of Handers · Stanmore, North London
