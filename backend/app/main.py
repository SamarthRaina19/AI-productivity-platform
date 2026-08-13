from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials = True, 
    allow_methods= ["*"],
    allow_headers = ["*"],
)

@app.get("/")
def home():
    return {
        "message": "Process is running successfully"
    }

@app.get("/dashboard")
def dashboard():
    return {
        "username":"Sam",
        "focus_Score": 86,
        "current_mode" : "Deep Focus"
    }

@app.get("/profile")
def profile():
    return {
        "username": "Sam",
        "course" : "CSE",
        "project" : "Focus App"
    }