# flamewise.ca

The website of Flame Wise Tattoo Collective (Toronto): the artists, and a form to tell the studio about a tattoo idea.
Astro, Tailwind, and a Cloudflare Worker (`web-flamewise-ca`).

| Path | What it is |
| --- | --- |
| `src/pages/` | Pages (pre-rendered) and `api/submit-quote.ts`, which runs on the Worker and emails each request through Resend |
| `src/content/artists/` | One Markdown file per artist; `update-artists.mjs` rewrites their front matter with the guide comments |
| `public/` | Artist photos, fonts, favicons |
| `wrangler.jsonc` | The Worker: Cloudflare account, assets, domains |

## Working on it

```sh
npm install
npm run build                    # the build is the check
npx astro preview --port 4322    # run it after a build
npx wrangler deploy              # publish the last build
npm run generate-types           # types for the Worker's env (worker-configuration.d.ts)
```

Local runs need `RESEND_API_KEY` in `.dev.vars` (see `.dev.vars.example`) or `.env`; on Cloudflare it's a secret on the
Worker (`npx wrangler secret put RESEND_API_KEY`).
