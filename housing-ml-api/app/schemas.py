from pydantic import BaseModel, Field
from typing import List

class HouseInput(BaseModel):
    square_footage: float = Field(..., gt=0)
    bedrooms: int = Field(..., gt=0, le=20)
    bathrooms: float = Field(..., gt=0, le=20)
    year_built: int = Field(..., ge=1800, le=2100)
    lot_size: float = Field(..., gt=0)
    distance_to_city_center: float = Field(..., ge=0)
    school_rating: float = Field(..., ge=1, le=10)


class BatchPredictionRequest(BaseModel):
    properties: List[HouseInput]


class PredictionResponse(BaseModel):
    predicted_price: float


class BatchPredictionResponse(BaseModel):
    predictions: List[float]


class HealthResponse(BaseModel):
    status: str


class ErrorResponse(BaseModel):
    error: str