# Mind Compass, the Chapter 1 thinking style quiz

```bash
npm install
npm run dev      # http://localhost:3000
npm test
```

For real use, run `npm run build` then `npm start`.

Questions, options, results and the scoring rule are in `app/content.ts`.

## Responses

Each submission adds one row: time, name, class, phone, the 10 answers, the step count and the result.

### Connect the Google Sheet (once)

1. Open the sheet, then **Extensions > Apps Script**.
2. Replace everything in the editor with the contents of `google-sheet.gs` and save.
3. **Deploy > New deployment**, choose type **Web app**. Set *Execute as* to **Me** and *Who has access* to **Anyone**. Deploy and allow access.
4. Copy the web app URL (it ends in `/exec`) into a file named `.env.local`, then restart the site:

```
SHEET_WEBHOOK_URL=https://script.google.com/macros/s/.../exec
```

Rows go to the first tab the sheet was created with. The header row is added if that tab is empty. Keep the URL private: anyone who has it can add rows. After editing the script, use **Deploy > Manage deployments > Edit > New version** so the URL stays the same.

Without `SHEET_WEBHOOK_URL`, responses go to `data/responses.csv` on the machine running the site.

## CI/CD

`.github/workflows/ci-cd.yml` runs lint, tests and a build on every pull request and every push to `main`. If a push to `main` passes, it publishes a Docker image to `ghcr.io/akshayvs-tech/career`.

To run or update it on a server with Docker (log in first with `docker login ghcr.io` if the image is private):

```bash
docker pull ghcr.io/akshayvs-tech/career:latest
docker rm -f quiz
docker run -d --name quiz --restart unless-stopped -p 80:3000 -e SHEET_WEBHOOK_URL="https://script.google.com/macros/s/.../exec" ghcr.io/akshayvs-tech/career:latest
```

On hosts such as Vercel, set `SHEET_WEBHOOK_URL` in the project's environment variables. The file fallback does not work there.
