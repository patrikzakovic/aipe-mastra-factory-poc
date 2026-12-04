# AIPE Factory Demo

Jednoduchá TypeScript aplikácia určená ako testovací repozitár pre demo **AI SDLC Factory**.

Cieľom dema je ukázať managementu automatizovaný vývojový proces:

```text
GitHub Issue
    ↓
AI Analysis
    ↓
Implementation
    ↓
Automated Tests
    ↓
AI Code Review
    ↓
Pull Request for Human Review
```

Tento repozitár obsahuje počiatočnú verziu Transaction API. Funkcionalita z prvého GitHub issue sa nemá implementovať manuálne — zmenu má vykonať AI Factory.

## Aktuálny stav

- Express API napísané v TypeScripte
- `GET /transactions` endpoint
- statické testovacie transakcie bez databázy
- pripravený Vitest test runner
- bez kategorizácie transakcií

## Požiadavky

- Node.js
- npm
- Git

## Lokálne spustenie

Nainštaluj závislosti:

```bash
npm install
```

Spusti aplikáciu:

```bash
npm run dev
```

API bude dostupné na porte `3000`.

V druhom termináli over endpoint:

```bash
curl http://localhost:3000/transactions
```

Očakávaná odpoveď:

```json
[
  {
    "id": 1,
    "description": "TESCO",
    "amount": -45.5
  },
  {
    "id": 2,
    "description": "Salary",
    "amount": 2500
  },
  {
    "id": 3,
    "description": "Netflix",
    "amount": -12.99
  }
]
```

## Testy

Testy sa spúšťajú príkazom:

```bash
npm test
```

Testy pre kategorizáciu zatiaľ nie sú súčasťou počiatočnej verzie. Má ich doplniť AI agent pri spracovaní GitHub issue.

## Prvé zadanie pre AI Factory

V GitHube vytvor issue s nasledujúcim obsahom.

### Title

```text
Add transaction categorization
```

### Description

```text
Extend the existing transaction API with automatic transaction categorization.

Requirements:
- TESCO transactions should be categorized as Groceries.
- Netflix transactions should be categorized as Entertainment.
- Salary transactions should be categorized as Income.
- Unknown transactions should be categorized as Other.
- The GET /transactions endpoint must include a category field.
- Add automated tests covering all categories and unknown transactions.
- Preserve the existing API behavior.

Acceptance criteria:
- All tests pass.
- No unrelated changes.
- Open a pull request for human review.
```

## Plán dema

| Krok | Aktivita | Výsledok |
|---:|---|---|
| 1 | Príprava testovacieho repozitára | Jednoduchá aplikácia s testovacím runnerom |
| 2 | Vytvorenie GitHub issue | Jednoznačné zadanie pre AI agenta |
| 3 | Spustenie Mastra Factory | Lokálna Factory v Podmane |
| 4 | Pripojenie GitHubu | Factory získa prístup k repozitáru |
| 5 | Nastavenie coding sandboxu | Izolované a bezpečné vykonávanie kódu |
| 6 | Spustenie Issue → PR scenára | Agent analyzuje a implementuje zmenu |
| 7 | AI code review | Kontrola kvality a prípadná oprava |
| 8 | Management prezentácia | Ukážka výsledkov, priebehu a metrík |

## Očakávaný výsledok

AI Factory načíta issue, analyzuje existujúci projekt, vytvorí pracovnú vetvu, implementuje kategorizáciu, doplní testy, vykoná AI code review a otvorí pull request na ľudské schválenie.
