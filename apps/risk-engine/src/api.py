from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List, Optional, Dict
import uvicorn
from scoring import FraudScorer

app = FastAPI(title="Fraud Intelligence Risk Engine")
scorer = FraudScorer()

class RiskRequest(BaseModel):
    user_id: str
    behavior_data: Dict = {}
    graph_data: Dict = {}
    user_data: Dict = {}

@app.get("/")
def health():
    return {"status": "Risk Engine 100% Online", "version": "1.0.0"}

@app.post("/predict")
async def predict_risk(request: RiskRequest):
    try:
        result = scorer.calculate_combined_risk(
            request.user_data, 
            request.graph_data, 
            request.behavior_data
        )
        return {
            "user_id": request.user_id,
            **result
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8001)
