import json
from pathlib import Path

import pandas as pd
from sklearn.linear_model import LinearRegression

DATA_PATH = Path(__file__).parent / "sample_data.csv"
OUTPUT_PATH = Path(__file__).parents[1] / "src" / "engine" / "weights.json"

CATEGORY_COLUMNS = ["def", "mid", "width", "transition", "rolefit"]
CATEGORIES = {
    "def": "Defensive Stability",
    "mid": "Midfield Control",
    "width": "Width & Progression",
    "transition": "Transition Security",
    "rolefit": "Role Fit & Depth",
}


def train_model(df: pd.DataFrame) -> LinearRegression:
    X = pd.get_dummies(df[["tactical_priority", "risk_tolerance", "opposition_style"]])
    y = df[CATEGORY_COLUMNS]
    model = LinearRegression()
    model.fit(X, y)
    return model


def build_weights(df: pd.DataFrame) -> dict:
    base = df[CATEGORY_COLUMNS].mean().to_dict()

    def calc_modifiers(group_col: str) -> dict:
        modifiers = {}
        for value, group in df.groupby(group_col):
            mean_weights = group[CATEGORY_COLUMNS].mean()
            deltas = {}
            for key in CATEGORY_COLUMNS:
                base_value = base[key]
                delta = (mean_weights[key] / base_value) - 1
                deltas[CATEGORIES[key]] = round(float(delta), 3)
            modifiers[value] = deltas
        return modifiers

    weights = {
        "version": "2024.09",
        "baseWeights": {CATEGORIES[key]: round(float(value), 3) for key, value in base.items()},
        "tacticalPriority": calc_modifiers("tactical_priority"),
        "riskTolerance": calc_modifiers("risk_tolerance"),
        "oppositionStyle": calc_modifiers("opposition_style"),
    }
    return weights


def main() -> None:
    df = pd.read_csv(DATA_PATH)
    model = train_model(df)
    weights = build_weights(df)

    OUTPUT_PATH.write_text(json.dumps(weights, indent=2))
    print("Weights exported to", OUTPUT_PATH)
    print("Model coefficients:")
    print(model.coef_)


if __name__ == "__main__":
    main()
