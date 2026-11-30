# AMC Collections Dashboard — FY 2026

A React + Vite dashboard for tracking Annual Maintenance Contract (AMC) payment collections.

**Live demo:** https://deepakgodson1984.github.io/amc-collections-dashboard/

> All customer names and amounts in this repository are **fictional sample data**.

## Features

- Summary cards: total AMC value, total collected, balance receivable
- Payment-status donut chart and product-wise bar chart (hover for Received / 50% Paid / Pending amounts)
- Customer register with contract **From / To** period, search and status filter
- Add, edit and delete contracts; totals and charts update instantly
- Payment statuses: **Done** (fully received), **50% Done** (half paid), **Waiting** (not yet received)

> Data lives in browser memory (React state), so edits reset on refresh.
> The starting data is in `src/data/contracts.js`.

## Tech stack

| Layer | Tool |
|---|---|
| UI | React 18 |
| Build | Vite 5 |
| Charts | Recharts 2 |
| Hosting | GitHub Pages (auto-deployed with GitHub Actions) |

## How it was built

I designed this dashboard with **Claude (Anthropic's AI assistant)** as a pair-programming partner. I supplied the business requirements and domain logic (contract periods, 50% part-payment handling, collection tracking). Claude generated and iterated on the code, and I directed the changes, tested the results and prepared the project for deployment.

Along the way the AI-assisted workflow covered:

- Turning a business requirement into a working React prototype
- Iterating on UX details (From/To period columns, hover tooltips, status badges)
- Debugging a blank-page issue caused by CDN scripts failing when opened from a local file
- Restructuring the prototype into a maintainable multi-component Vite project
- Preparing a sanitized public version with sample data and a CI/CD deploy pipeline

## Project structure

```
amc-collections-dashboard/
├── .github/workflows/deploy.yml   # Build + deploy to GitHub Pages
├── index.html
├── package.json
├── vite.config.js
├── public/favicon.svg
└── src/
    ├── main.jsx                   # React entry point
    ├── App.jsx                    # Layout + shared state
    ├── index.css
    ├── theme.js                   # Brand colours + status metadata
    ├── utils.js                   # Paid/balance calculations, OMR formatting
    ├── data/contracts.js          # Sample contract data
    └── components/
        ├── Navbar.jsx
        ├── SummaryCards.jsx
        ├── StatusCharts.jsx
        └── ContractTable.jsx
```

## Run locally

Requires Node.js 18+.

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually http://localhost:5173).

Production build:

```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages

1. Push this project to the `main` branch of your repository.
2. In the repository go to **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` runs on every push to `main`. After it finishes (see the **Actions** tab), the site is live at `https://<your-username>.github.io/<repository-name>/`.

## Customising

- **Data:** edit `src/data/contracts.js`. Each record is `{ id, customer, product, from, to, receivable, status }`, with `receivable` in OMR.
- **Branding:** edit the constants at the top of `src/components/Navbar.jsx` and the footer text in `src/components/ContractTable.jsx`.
