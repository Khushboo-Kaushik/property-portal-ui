from fastapi import FastAPI
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware

from app.logger import logger
from app.exceptions import generic_exception_handler

from app.schemas import (
    HouseInput,
    BatchPredictionRequest,
    PredictionResponse,
    BatchPredictionResponse,
    HealthResponse
)
from app.model import (
    model,
    metrics,
    features
)
app = FastAPI(
    title="Housing Price Prediction API",
    description="Predict housing prices using a trained Linear Regression model",
    version="1.0.0"
)


app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.add_exception_handler(
    Exception,
    generic_exception_handler
)

@app.get("/")
def root():
    return {
        "message": "Housing Prediction API Running"
    }


@app.get("/health")
def health():
    return {
        "status": "healthy"
    }


@app.get("/model-info")
def model_info():

    coefficient_map = dict(
        zip(features, model.coef_.tolist())
    )

    return {
        "model": "Linear Regression",
        "features": features,
        "coefficients": coefficient_map,
        "intercept": model.intercept_,
        "metrics": metrics
    }


@app.post("/predict")
def predict(data: HouseInput):

    values = [[
        data.square_footage,
        data.bedrooms,
        data.bathrooms,
        data.year_built,
        data.lot_size,
        data.distance_to_city_center,
        data.school_rating
    ]]

    prediction = model.predict(values)

    return {
        "predicted_price": round(
            float(prediction[0]),
            2
        )
    }


@app.post("/predict/batch")
def predict_batch(
    request: BatchPredictionRequest
):

    rows = []

    for item in request.properties:
        rows.append([
            item.square_footage,
            item.bedrooms,
            item.bathrooms,
            item.year_built,
            item.lot_size,
            item.distance_to_city_center,
            item.school_rating
        ])

    predictions = model.predict(rows)

    return {
        "predictions": [
            round(float(x), 2)
            for x in predictions
        ]
    }
    