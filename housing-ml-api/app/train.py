import pandas as pd
import joblib

from sklearn.linear_model import LinearRegression
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_absolute_error, r2_score

df = pd.read_csv("data/housing.csv")

X = df.drop(columns=["id", "price"])
y = df["price"]

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42
)

model = LinearRegression()

model.fit(X_train, y_train)

predictions = model.predict(X_test)

metrics = {
    "r2": float(r2_score(y_test, predictions)),
    "mae": float(mean_absolute_error(y_test, predictions))
}

joblib.dump(
    {
        "model": model,
        "metrics": metrics,
        "features": X.columns.tolist()
    },
    "model/house_price.pkl"
)

print(metrics)
print("Model saved successfully")