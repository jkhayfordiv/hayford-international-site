# Hayford International GK Corporate Website

Official bilingual (English / Japanese) corporate website for **Hayford International GK (合同会社ヘイフォード・インターナショナル)**, built with React + Vite + TypeScript and deployed on Cloudflare Pages with a Pages Function contact endpoint (`/api/contact`) powered by Resend.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

Output is written to `dist/`.

## Cloudflare Pages Deployment & Environment Variables

1. Connect the `hayford-international-site` repository in **Cloudflare Dashboard → Workers & Pages → Create → Pages**.
   - Build command: `npm run build`
   - Build output directory: `dist`
2. Add environment variable (Secret) in **Pages → Settings → Environment variables**:
   - `RESEND_API_KEY`: Sending-only Resend API key scoped to `hayfordinternational.com`
3. Bind custom domains: `hayfordinternational.com` and `www.hayfordinternational.com`.

## Post-Incorporation Toggle

Once registration (登記) is complete, open `src/data/content.ts` and change:

```ts
export const PENDING_INCORPORATION = false;
```
