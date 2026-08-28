# My Wallet — V1 Alpha

A local-first personal finance PWA designed for personal use.

## Included
- Current Account, Savings, and Bitcoin wallets
- Manual expense, income, and transfer logging
- Optional Transaction Name + Note, editable later
- Learned Transaction Name suggestions from saved history
- Preset expense/income categories
- Week / Month / Year / All Time statistics
- Category breakdowns, spending-over-time chart, automatic insights
- RSD/EUR display switch
- BTC/EUR live price refresh via Coinbase public spot endpoint
- EUR/RSD refresh via ExchangeRate-API open no-key endpoint
- Balance adjustment that does not count as income/expense
- Edit, delete, Undo delete
- Export/import JSON backup
- Multi-step Reset All Data
- Dark / Light / System appearance
- PWA manifest + offline static asset cache

## Important note about reminders
A browser/PWA cannot reliably schedule a local notification while fully closed on every iPhone without a push service.
V1 therefore includes a best-effort reminder while the app is active/opened.
A fully reliable closed-app daily reminder can later be added with an iPhone Shortcut or a push backend.

## Run locally on a Mac
In Terminal, inside this folder:

```bash
python3 -m http.server 8080
```

Then open:

http://localhost:8080

For actual iPhone Home Screen installation, host the folder over HTTPS (for example GitHub Pages) and open that URL in Safari.

## Data
Data is stored only in browser local storage for this origin.
Updating the app at the same URL does not intentionally reset the data.
Use Settings → Export Backup regularly, especially before major updates.

## Version
1.0.0-alpha
