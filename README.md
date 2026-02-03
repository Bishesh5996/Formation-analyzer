# Football Tactical Analysis & Decision-Support Platform Using Machine Learning for Optimum Results

Frontend-only dissertation prototype built with React + Vite + Tailwind. The platform evaluates formation suitability using rule-based tactical logic and ML-assisted weighting for calibration only.

## Run

```bash
npm install
npm run dev
```

## Tests

```bash
npm test
```

## Scope & ethics

- No backend services; all data is stored in browser localStorage under a single key.
- No match outcome prediction; the engine produces suitability and structural reasoning only.
- No “best formation guaranteed” claims; results require analyst interpretation.

## Evaluation approach

- **Rule-based tactical evaluation**: assigns players to role slots, applies penalties for secondary and out-of-position usage, and scores five categories (Defensive Stability, Midfield Control, Width & Progression, Transition Security, Role Fit & Depth).
- **ML-assisted weighting (calibration only)**: an offline Python script trains an interpretable linear model on synthetic data and exports `src/engine/weights.json` for contextual weighting. It does not predict outcomes.

## ML calibration

Run the offline training script to regenerate weights:

```bash
python ml/train_weights.py
```

The script reads `ml/sample_data.csv` and exports weights into `src/engine/weights.json`.

## Generating seed data from CSV

```bash
npm run gen:seed
```

CSV lives at `data/players_seed_elite.csv`.
Generated seed output is committed to the repo for repeatable demos.
No runtime CSV parsing is used in the frontend-only app.

## Project structure

- `src/pages/*` UI routes
- `src/components/*` reusable components
- `src/store/store.jsx` localStorage-backed state
- `src/engine/evaluateFormation.js` evaluation engine
- `src/engine/weights.json` ML-calibrated weights
- `src/assets/system-architecture.svg` architecture diagram

## Notes

This prototype is an academic decision-support tool. It does not include commercial or administrative features (payments, auth, admin panels).
