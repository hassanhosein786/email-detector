from pydantic import BaseModel, Field


class PredictionRequest(BaseModel):
    subject: str = Field(default="", max_length=200)
    sender: str = Field(default="", max_length=200)
    text: str = Field(min_length=1, max_length=20000)


class PredictionResponse(BaseModel):
    prediction: str
    probability: float
    top_terms: list[str]
    highlight_phrases: list[str]

