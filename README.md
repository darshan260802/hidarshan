# hidarshan — Darshan Patel's portfolio

**Live:** https://hidarshan.vercel.app

A single-page portfolio, plain HTML, CSS and JS with no build step. It opens with an intro: a SQL query loads five projects, "Hi, I'm Darshan." blurs in, and the name zooms from its centre into the site. After that, each project takes over the screen as a full-height colour card stacked over the previous one.

![Preview](assets/og.png)

## Files

| Path | What it is |
|---|---|
| `index.html` | The page: markup, styles, intro and scroll animations |
| `content.js` | All copy and project facts, so text can change without touching the design |
| `assets/` | Screenshots, preview image, icons, résumé PDF |
| `vercel.json` | Clean URLs, cache and security headers |
| `v1-original.html` | First design draft, kept for reference and not deployed (see `.vercelignore`) |

## Run locally

Any static server works:

```sh
npx serve .
```

## Deploy

```sh
npx vercel deploy --prod --yes
```

Motion turns down when the device asks for reduced motion, and the intro can be skipped with the button, Esc or Space.
