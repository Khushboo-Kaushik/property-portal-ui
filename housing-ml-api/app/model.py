import joblib

bundle = joblib.load("model/house_price.pkl")

model = bundle["model"]
metrics = bundle["metrics"]
features = bundle["features"]