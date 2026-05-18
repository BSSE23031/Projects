import re
import pickle
import os

from fastapi import FastAPI, Request, Form
from fastapi.responses import HTMLResponse
from fastapi.templating import Jinja2Templates
from fastapi.staticfiles import StaticFiles

# =========================
# NLP PREPROCESSING
# =========================

def clean_url(text):

    # Remove protocol
    text = re.sub(r"https?://", "", text)

    # Split URL into tokens
    tokens = re.split(r"[^a-zA-Z0-9]", text)

    # Keep useful tokens
    tokens = [
        t.lower()
        for t in tokens
        if len(t) >= 2 and re.search(r"[a-zA-Z]", t)
    ]

    return " ".join(tokens)

# =========================
# TRUSTED DOMAINS
# =========================

trusted_domains = [
    "google.com",
    "youtube.com",
    "microsoft.com",
    "edu.pk",
    "gov.pk"
]

# =========================
# LOAD MODEL
# =========================

MODEL_PATH = "models/model.pkl"
VECTORIZER_PATH = "models/vectorizer.pkl"

if not os.path.exists(MODEL_PATH) or not os.path.exists(VECTORIZER_PATH):

    raise RuntimeError(
        "Model files not found. Please run 'python train.py' first."
    )

model = pickle.load(open(MODEL_PATH, "rb"))

vectorizer = pickle.load(open(VECTORIZER_PATH, "rb"))

# =========================
# FASTAPI APP
# =========================

app = FastAPI()

app.mount("/static", StaticFiles(directory="static"), name="static")

templates = Jinja2Templates(directory="templates")

# =========================
# HOME PAGE
# =========================

@app.get("/", response_class=HTMLResponse)
async def home(request: Request):

    return templates.TemplateResponse(
        request=request,
        name="index.html",
        context={
            "prediction": ""
        }
    )

# =========================
# PREDICT URL
# =========================

@app.post("/predict", response_class=HTMLResponse)
async def predict(request: Request, url: str = Form(...)):

    # Empty input validation
    if not url.strip():

        return templates.TemplateResponse(
            request=request,
            name="index.html",
            context={
                "prediction": "Please enter a URL"
            }
        )

    # Check trusted domains first
    if any(domain in url.lower() for domain in trusted_domains):

        prediction = [1]

    else:

        # Clean URL
        cleaned = clean_url(url)

        # Convert to TF-IDF
        vector = vectorizer.transform([cleaned])

        # Predict
        prediction = model.predict(vector)

    # Final Result
    if prediction[0] == 0:

        result = "⚠️ Phishing URL Detected"

    else:

        result = "✅ Legitimate URL"

    return templates.TemplateResponse(
        request=request,
        name="index.html",
        context={
            "prediction": result
        }
    )