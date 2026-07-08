from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import os

app = FastAPI(title="BOQ Cost Intelligence API", version="1.0.0")

cors_origins = os.getenv("CORS_ORIGINS", "*").split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {"service": "BOQ Cost Intelligence API", "status": "running"}

@app.get("/health")
def health_check():
    return {"status": "healthy"}

@app.get("/api/demo")
def demo_data():
    return {
        "project_name": "Prestige BKC Commercial Tower",
        "city": "Mumbai",
        "contract_value_cr": 118.75,
        "planned_margin_pct": 18.0,
        "kpis": [
            {"label": "Cost per sqft", "value": 4750, "unit": "INR"},
            {"label": "Margin at Risk", "value": 4.2, "unit": "Cr"},
            {"label": "Critical Flags", "value": 8, "unit": "count"}
        ],
        "top_variance_items": [
            {"item": "HVAC VRF System", "variance_pct": 22.1, "impact_cr": 1.8},
            {"item": "Premium Vitrified Tiles", "variance_pct": 23.2, "impact_cr": 0.5},
            {"item": "Chiller 400 TR", "variance_pct": 12.7, "impact_cr": 0.4}
        ]
    }