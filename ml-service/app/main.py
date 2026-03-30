from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.model import ensure_model, predict_email
from app.schemas import PredictionRequest, PredictionResponse

app = FastAPI(title="Phishing Detector ML Service", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
def startup_event():
    ensure_model()


@app.get("/health")
def health_check():
    return {"ok": True}


@app.post("/predict", response_model=PredictionResponse)
def predict(payload: PredictionRequest):
    return predict_email(payload.subject, payload.sender, payload.text)

