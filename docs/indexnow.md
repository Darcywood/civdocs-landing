# IndexNow

CivDocs notifies IndexNow after each successful Production deploy.

## Key file

The IndexNow key is public. It is hosted at:

`https://www.civdocs.com.au/7a55cafe2805f1fb994d6cc532be56b4.txt`

The file lives in `public/7a55cafe2805f1fb994d6cc532be56b4.txt` and contains only the key.

## Automatic submit

`.github/workflows/indexnow.yml` runs on GitHub `deployment_status` events. Vercel posts these when a deploy finishes. The job runs only when the state is `success` and the environment is `Production`.

The workflow checks out the deployed commit and runs `scripts/indexnow-submit.mjs`. That script reads every URL from `https://www.civdocs.com.au/sitemap.xml` and POSTs up to 10,000 URLs as JSON to `https://api.indexnow.org/indexnow`.

No repository secrets are required. The workflow and script are written so a submit error does not fail the deploy.

## Why every sitemap URL is submitted

The preferred approach was to submit URLs for files changed in the deployed commit, then fall back to a sitemap diff. Mapping this Next.js repo to public URLs is fiddly: routes live in the App Router, blog posts come from markdown filenames, and many pages are driven by shared data files. Submitting the live sitemap on each Production deploy is simpler and still tells IndexNow about the pages we want indexed.

## Manual bulk submit

Do the first bulk submit after the key file is live:

```bash
curl -sS -X POST 'https://api.indexnow.org/indexnow' \
  -H 'Content-Type: application/json; charset=utf-8' \
  -d '{
    "host": "www.civdocs.com.au",
    "key": "7a55cafe2805f1fb994d6cc532be56b4",
    "keyLocation": "https://www.civdocs.com.au/7a55cafe2805f1fb994d6cc532be56b4.txt",
    "urlList": ["https://www.civdocs.com.au/"]
  }'
```

Replace `urlList` with the full sitemap URL list for a bulk submit. A dry run of the workflow script is:

```bash
node scripts/indexnow-submit.mjs --dry-run
```
