from fastapi import FastAPI
from pydantic import BaseModel
import pandas as pd
from joblib import load
from fastapi.middleware.cors import CORSMiddleware

# ----------- Allow Frontend Access (IMPORTANT) --------------
app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ----------- Load ML Model ----------------
model = load("model/fraud_model.pkl")

# ----------- Input Schema for Prediction -----
class Transaction(BaseModel):
    account_age_days: float
    transaction_amount: float
    hour: int
    weekday: int
    is_high_value: int

# ----------- Root API -----------------------
@app.get("/")
def home():
    return {"message": "Fraud Prediction API is running!"}

# ----------- Predict API --------------------
@app.post("/predict")
def predict(data: Transaction):
    df = pd.DataFrame([data.dict()])
    prediction = model.predict(df)[0]
    return {"is_fraud": int(prediction)}
