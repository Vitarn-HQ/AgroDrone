from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional, Dict
from datetime import datetime
import numpy as np

app = FastAPI(title="AgroDrone Analysis Engine", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class FieldData(BaseModel):
    field_id: str
    name: str
    crop_type: str
    area_ha: float
    location: Dict[str, float]

class MultispectralData(BaseModel):
    field_id: str
    ndvi: float
    moisture: float
    temperature: float
    timestamp: str

class CropAnalysis(BaseModel):
    field_id: str
    health_score: float
    growth_stage: str
    recommendations: List[str]

class AnalysisEngine:
    def __init__(self):
        self.fields = {}
        self.multispectral_data = {}
        
    def register_field(self, field: FieldData):
        self.fields[field.field_id] = field.dict()
        return field.field_id
    
    def process_multispectral(self, data: MultispectralData) -> CropAnalysis:
        if data.field_id not in self.fields:
            raise HTTPException(status_code=404, detail="Field not found")
        
        # Calculate health score based on NDVI and other factors
        health_score = (data.ndvi * 50) + (data.moisture / 100 * 30) + (data.temperature / 35 * 20)
        health_score = min(100, max(0, health_score))
        
        # Determine growth stage
        if data.ndvi < 0.3:
            growth_stage = "Early Vegetative"
        elif data.ndvi < 0.5:
            growth_stage = "Mid Vegetative"
        elif data.ndvi < 0.7:
            growth_stage = "Reproductive"
        else:
            growth_stage = "Maturity"
        
        # Generate recommendations
        recommendations = []
        if data.ndvi < 0.5:
            recommendations.append("Consider nitrogen application")
        if data.moisture < 50:
            recommendations.append("Increase irrigation")
        if data.moisture > 80:
            recommendations.append("Monitor for fungal diseases")
        if health_score < 60:
            recommendations.append("Conduct soil nutrient analysis")
        if health_score > 80:
            recommendations.append("Schedule harvest preparation")
        
        return CropAnalysis(
            field_id=data.field_id,
            health_score=round(health_score, 1),
            growth_stage=growth_stage,
            recommendations=recommendations
        )
    
    def calculate_ndvi(self, nir_band: List[List[float]], red_band: List[List[float]]) -> float:
        nir = np.array(nir_band)
        red = np.array(red_band)
        ndvi = (nir - red) / (nir + red + 1e-10)
        return float(np.mean(ndvi))

analysis_engine = AnalysisEngine()

@app.on_event("startup")
async def startup_event():
    analysis_engine.register_field(FieldData(
        field_id="F1",
        name="North Field",
        crop_type="Corn",
        area_ha=120,
        location={"lat": 40.7128, "lng": -74.0060}
    ))
    analysis_engine.register_field(FieldData(
        field_id="F2",
        name="East Field",
        crop_type="Wheat",
        area_ha=85,
        location={"lat": 40.7580, "lng": -73.9855}
    ))

@app.get("/")
async def root():
    return {
        "name": "AgroDrone Analysis Engine",
        "version": "1.0.0",
        "status": "operational",
        "description": "Multispectral crop analysis from drone data"
    }

@app.get("/health")
async def health_check():
    return {"status": "healthy", "timestamp": datetime.now().isoformat()}

@app.post("/field/register")
async def register_field(field: FieldData):
    field_id = analysis_engine.register_field(field)
    return {"field_id": field_id, "status": "registered"}

@app.get("/fields")
async def get_fields():
    return {"fields": list(analysis_engine.fields.values())}

@app.post("/analysis/process")
async def process_analysis(data: MultispectralData) -> CropAnalysis:
    return analysis_engine.process_multispectral(data)

@app.post("/analysis/ndvi")
async def calculate_ndvi(nir_band: List[List[float]], red_band: List[List[float]]):
    ndvi = analysis_engine.calculate_ndvi(nir_band, red_band)
    return {"ndvi": ndvi}

@app.get("/field/{field_id}/history")
async def get_field_history(field_id: str):
    if field_id not in analysis_engine.fields:
        raise HTTPException(status_code=404, detail="Field not found")
    
    # Simulate historical data
    history = []
    for i in range(12):
        history.append({
            "week": i + 1,
            "ndvi": round(np.random.random() * 0.4 + 0.4, 2),
            "moisture": round(np.random.random() * 30 + 50, 0),
            "temperature": round(np.random.random() * 10 + 20, 0)
        })
    
    return {"field_id": field_id, "history": history}

@app.get("/metrics")
async def get_metrics():
    total_area = sum(f["area_ha"] for f in analysis_engine.fields.values())
    
    return {
        "total_fields": len(analysis_engine.fields),
        "total_area_ha": total_area,
        "avg_ndvi": 0.67,
        "avg_health": 76.0,
        "drone_coverage": 98.5
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8006)
