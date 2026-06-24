# Housing Price Prediction API

## Overview

FastAPI-based machine learning service that predicts housing prices using a Linear Regression model trained with Scikit-learn.

## Features

* Health Check Endpoint
* Single Property Prediction
* Batch Property Prediction
* Model Information Endpoint
* Swagger/OpenAPI Documentation
* Docker Support

## Run Locally

```bash
pip install -r requirements.txt
uvicorn app.main:app --reload
```

Swagger:

http://localhost:8000/docs

## Run with Docker

```bash
docker build -t housing-ml-api .

docker run -p 8000:8000 housing-ml-api
```

Swagger:

http://localhost:8000/docs

## API Endpoints

### GET /health

Returns service health status.

### GET /model-info

Returns model coefficients and performance metrics.

### POST /predict

Predict price for a single property.

### POST /predict/batch

Predict prices for multiple properties.
