Lienmark is a shared registry on Stellar that helps lenders stop the same car, generator or machine being pledged for two loans. Lenders and borrowers sign each claim together, assets can be held while a loan is processed, and refinancing moves a claim to a new lender in one step. Lienmark holds no funds and is not a legal filing.

# lienmark-api

FastAPI service for [Lienmark](../../../lienmark-contracts): asset lookup, multi-party signing and event indexing.

> Status: design stage.

## Features it powers
- **Two-key liens:** creates a signing request, collects the lender's and borrower's authorisations, then submits.
- **Disbursement hold:** shows hold status and time left on every lookup, and warns the lender before a hold lapses.
- **Atomic refinance:** coordinates three signatures and submits only when all are present.

## How it works
- `asset_key = HMAC-SHA256(SECRET, type:identifier)` after normalising the VIN, chassis or serial number.
- Wallets sign. The API never holds a lender's or borrower's key.
- Contract events are indexed from Soroban RPC into PostgreSQL.

## Endpoints
| Method | Path | Purpose |
|---|---|---|
| POST | `/auth/challenge`, `/auth/verify` | Wallet sign-in (SEP-10 style) |
| POST | `/assets/lookup` | Clear, held, encumbered or disputed |
| POST | `/requests` | Start a hold, lien, extension or refinance |
| GET | `/requests/{id}` | What to sign and who is still missing |
| POST | `/requests/{id}/signatures` | Add a signature; submits when complete |
| POST | `/liens/build`, `/liens/submit` | Lender-only release or hold cancellation |
| GET | `/liens` | The signed-in user's records |

## Run
```bash
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env   # DATABASE_URL, SOROBAN_RPC_URL, CONTRACT_ID, ASSET_KEY_SECRET
uvicorn app.main:app --reload
```

## Security notes
Back up `ASSET_KEY_SECRET`: losing or changing it breaks lookups for existing records. Limit lookups to approved lenders, and rate-limit and log them.

## License
MIT
