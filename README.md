# Master Plan

Installable web app for Phillip & wife: buy a house in Jamaica through NHT, save $50 a week in JMMB, and pay off all debts.
Planning only. It never moves money and never asks for a TRN, SSN, bank/JMMB/card numbers, PINs or passwords.

Live: https://phillipalvaranga-arch.github.io/master-plan/

## Shared files (identical copies live in `jamaica-money`)
- `mp-data.js` – schema, math, merge, Gist sync (no DOM; also works in Node and can be pasted into the Personal Ledger)
- `mp-ui.js` + `mp.css` – the screens
- Routes: `#/jmmb`, `#/house`, `#/debts`, `#/sync`

## Sync format: `master-plan.json`
Stored in a private Gist owned by Phillip (his own gist-scope token, pasted into `#/sync`, kept only on the device).
Only the `master-plan.json` file is written; other files in the Gist (e.g. `personal-ledger.json`) are never touched.
Any app that finds a gist containing `master-plan.json` uses that gist.

```json
{
  "app": "master-plan", "schema": 1, "updatedAt": "ISO time",
  "data": {
    "settings": { "weeklyGoal": 50, "jmmbStart": 0, "houseGoal": 0, "closingGoal": 0, "targetYear": "", "area": "",
                  "returnPct": 0, "strategy": "snowball|avalanche", "cur": "$|US$|J$" },
    "settingsTimes": { "<settingKey>": "ISO time" },
    "deposits":    [{ "id", "date": "YYYY-MM-DD", "amount", "note", "createdAt", "updatedAt" }],
    "debts":       [{ "id", "name", "balance": "balance when added/edited", "payment": "monthly", "apr": null, "createdAt", "updatedAt" }],
    "payments":    [{ "id", "debtId", "date", "amount", "createdAt", "updatedAt" }],
    "customSteps": [{ "id", "text", "createdAt", "updatedAt" }],
    "checks":      { "<stepId>": { "v": true, "t": "ISO time" } },
    "tombstones":  { "deposits": {"id":"ISO"}, "debts": {}, "payments": {}, "customSteps": {} }
  }
}
```
Merge rule: items merge by `id`, newest `updatedAt` wins; a tombstone newer than the item deletes it; settings and checks merge per key by time.
Current JMMB total = `jmmbStart` + sum of deposits. Debt owed = `balance` − sum of its payments.
Built-in NHT step ids are `nht-*` (see `NHT_STEPS` in `mp-data.js`).
Local storage keys (shared by both apps because they share the github.io origin): `mp-state`, `mp-sync-token`, `mp-gist-id`, `mp-last-sync`.
