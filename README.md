# Pocket Ledger — Personal Expense Tracker
A beginner JavaScript project for recording income and spending in Malaysian ringgit.

## Features
- Add and delete transactions with a description, date, category and type.
- Filter by month and type. Totals and CSV exports follow those filters.
- Keep entries in browser localStorage. No account, server or bank integration.
- Integer-cent calculations, input validation, safe text rendering and CSV escaping.

## Run
Install Python 3, open a terminal in this folder and run:
```sh
python -m http.server 8000
```
Open http://localhost:8000. Stop with Ctrl+C. Use localhost so browser features such as crypto.randomUUID are available.

## Test
With Node.js installed, run `node --test test.cjs`.
Manual check: add RM100 income and RM12.50 expense, confirm RM87.50 balance, refresh, filter a different month, reset filters, export, then delete an entry.

## Files
- `index.html`: accessible form and table structure
- `style.css`: responsive layout
- `logic.js`: validation, filters, totals and CSV conversion
- `app.js`: DOM events and persistence
- `test.cjs`: automated logic checks

## Limits
Data stays in one browser and can be lost when site data is cleared. CSV is an export only, import is not implemented. This learning app has no encryption, synchronisation or financial account connection.

## Development note
Created as an AI-assisted guided learning project for an internship portfolio. Review the code, run the checks and describe your own modifications accurately. No independent development history or professional client work is claimed.

## Next exercise
Add a category filter yourself, then update the README with what you changed.
