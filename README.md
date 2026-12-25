# ReelNova

Free Instagram Reel downloader — https://www.reelnova.in

Paste a public Instagram Reel link, preview the video and save it in HD.
No app install and no Instagram login. Built with Next.js 15 + Tailwind CSS,
deployed on Vercel behind Cloudflare.

## Run locally

```bash
npm install
cp .env.example .env.local   # fill in the values
npm run dev
```

## Environment variables

| Name | Purpose |
| --- | --- |
| `RAPIDAPI_KEY` | RapidAPI key used server-side to fetch public Reel media |
| `ADMIN_PASSWORD` | Password for `/admin` |
| `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN` | Optional download/page-view stats |

Set the same variables in Vercel (Project > Settings > Environment
Variables) for production. Never hardcode keys in the repo — it is public.

## Notes

- The live host is `www.reelnova.in`; canonical, sitemap and Open Graph URLs
  all use www.
- Only public Instagram links work. ReelNova is not affiliated with
  Instagram or Meta; download only content you own or may save.
