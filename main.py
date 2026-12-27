"""
Pranav Matham - Portfolio Backend

Framework: FastAPI
Timezone: Asia/Kolkata

Run locally:
    uvicorn main:app --reload --port 8000

Endpoints:
    GET  /api/health
    GET  /api/season
    GET  /api/portfolio
    POST /api/contact
"""

import os
import re
import time
import json

from urllib.error import HTTPError, URLError
from urllib.request import Request as URLRequest, urlopen
import calendar

from collections import defaultdict, deque
from datetime import datetime
from pathlib import Path
from threading import Lock
from typing import Any
from zoneinfo import ZoneInfo

from fastapi import FastAPI, HTTPException, Request
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field, field_validator


# ==================================================
# 1. APPLICATION CONFIGURATION
# ==================================================

app = FastAPI(
    title="Pranav Matham Portfolio API",
    description="Backend API for Pranav Matham's developer portfolio.",
    version="1.0.0"
)

TIMEZONE = ZoneInfo("Asia/Kolkata")
BASE_DIR = Path(__file__).resolve().parent


# ==================================================
# 2. CORS CONFIGURATION
# ==================================================

DEFAULT_ORIGINS = [
    "https://my-portfolio-eta-six-36.vercel.app",
    "http://localhost:5500",
    "http://127.0.0.1:5500",
    "http://localhost:5501",
    "http://127.0.0.1:5501",
]

origins_from_env = os.getenv("ALLOWED_ORIGINS")

ALLOWED_ORIGINS = (
    [item.strip() for item in origins_from_env.split(",") if item.strip()]
    if origins_from_env
    else DEFAULT_ORIGINS
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=False,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Content-Type"],
)


# ==================================================
# 3. PROFILE INFORMATION
# ==================================================

PROFILE: dict[str, Any] = {
    "name": "Pranav Matham",
    "role": "Python-focused Full-Stack Developer",
    "degree": "B.E. Computer Science and Engineering",
    "graduation": "2026",
    "college": "SJB Institute of Technology",
    "location": "Bengaluru, India",
    "email": "mathampranav@gmail.com",

    "github": "https://github.com/PRANAV-MS25",

    "linkedin": (
        "https://www.linkedin.com/in/pranav-matham/"
    ),

    "resume": "Pranav_Matham_Resume.pdf",

    "summary": (
        "A 2026 B.E. Computer Science graduate interested in "
        "Python development, backend engineering, full-stack "
        "applications, and practical AI/ML systems."
    ),
}


# ==================================================
# 4. PROJECT CATALOGUE
# ==================================================

PROJECTS: list[dict[str, Any]] = [

    {
        "key": "thyroid",
        "category": "ai",
        "image": "thyroid.png",
        "label": "AI / Computer Vision",
        "featured": "IEEE · 2026",
        "title": "Thyroid Nodule Detection Engine",
        "meta": "Deep Learning · Medical Imaging",

        "description": (
            "An ultrasound image analysis project using an "
            "EfficientNet-based classification pipeline "
            "and Grad-CAM visual explanations."
        ),

        "tags": [
            "Python",
            "TensorFlow",
            "EfficientNet",
            "OpenCV",
            "Flask"
        ],

        "github": "https://github.com/PRANAV-MS25",
        "role": "End-to-end implementation",

        "long_description": (
            "An end-to-end deep learning system for ultrasound "
            "analysis. The image pipeline prepares inputs for "
            "an EfficientNet-based classifier, while Grad-CAM "
            "visualisations help explain which image regions "
            "influenced a prediction."
        ),

        "pipeline": [
            "Image preprocessing",
            "EfficientNet classifier",
            "Class prediction",
            "Grad-CAM visualisation",
            "Flask interface"
        ]
    },

    {
        "key": "buspass",
        "category": "software",
        "image": "buspass.png",
        "label": "Python / Django",
        "title": "BusPass Automation Engine",
        "meta": "Full-Stack Web Application",

        "description": (
            "A digital transit-pass platform with user roles, "
            "application workflows, database-backed records, "
            "and QR pass generation."
        ),

        "tags": [
            "Python",
            "Django",
            "SQLite",
            "QR Generation"
        ],

        "github": (
            "https://github.com/PRANAV-MS25/Mybuspass_project"
        ),

        "role": "Full-stack developer",

        "long_description": (
            "A web-based transit pass manager with role-based "
            "sign-in, approval workflows, database-backed "
            "records, and digital QR pass generation."
        ),

        "pipeline": [
            "Django application",
            "Role-based access",
            "Approval workflow",
            "SQLite records",
            "QR pass generation"
        ]
    },

    {
        "key": "traffic",
        "category": "systems",
        "image": "NeuroSphere-X.png",
        "label": "Real-Time Systems",
        "title": "NeuroSphere-X Smart City",
        "meta": "Urban Technology · Telemetry",

        "description": (
            "An urban monitoring concept using a FastAPI "
            "backend, WebSocket telemetry, and a live dashboard."
        ),

        "tags": [
            "FastAPI",
            "React",
            "WebSockets",
            "Python"
        ],

        "github": (
            "https://github.com/PRANAV-MS25/"
            "-URban-Tech-NeuroSphere-X-"
        ),

        "role": "Backend and systems development",

        "long_description": (
            "An urban monitoring dashboard concept combining "
            "asynchronous FastAPI endpoints, WebSocket-based "
            "telemetry, and a React interface for live information."
        ),

        "pipeline": [
            "FastAPI endpoints",
            "WebSocket stream",
            "Telemetry processing",
            "React dashboard"
        ]
    },

    {
        "key": "railway",
        "category": "software",
        "image": "railway.png",
        "label": "Cross-Platform Application",
        "title": "Railway Reservation System",
        "meta": "Application Development",

        "description": (
            "A ticket-booking application concept covering "
            "passenger details, seat allocation, schedules, "
            "and cancellation workflows."
        ),

        "tags": [
            "Flutter",
            "Firebase",
            "Node.js",
            "SQL"
        ],

        "github": None,
        "github_label": "Private / unavailable",

        "role": "Application developer",

        "long_description": (
            "A cross-platform ticket-booking application "
            "covering passenger records, booking states, "
            "seat allocation, schedules, and cancellations."
        ),

        "pipeline": [
            "Flutter interface",
            "Booking workflow",
            "Backend services",
            "Passenger records"
        ]
    },

    {
        "key": "nutri",
        "category": "ai",
        "image": "Nutri-AI.png",
        "label": "Computer Vision",
        "title": "Nutri-AI Nutrition Vision",
        "meta": "Applied AI · Food Analysis",

        "description": (
            "A food-image analysis concept combining computer "
            "vision with nutrition data lookup."
        ),

        "tags": [
            "Python",
            "OpenCV",
            "Node.js",
            "Nutrition API"
        ],

        "github": None,
        "github_label": "Active build",

        "role": "AI / computer vision development",

        "long_description": (
            "A computer-vision application concept that "
            "recognises food from images and connects the "
            "result to nutrition information."
        ),

        "pipeline": [
            "Image capture",
            "Image recognition",
            "Food lookup",
            "Nutrition information"
        ]
    }

]


# ==================================================
# 5. SEASON CONFIGURATION
# ==================================================

SEASONS = {

    "winter": {
        "key": "winter",
        "label": "Winter mode",
        "symbol": "❄️",
        "mood": "Snowfall · Calm · Focus",
        "description": "A quiet winter scene with soft snowfall.",
        "effect": "snow",
        "overline": "THE WINTER EDITION",
        "accent": "#a6d9f5",
        "months": [12, 1, 2]
    },

    "spring": {
        "key": "spring",
        "label": "Spring mode",
        "symbol": "🌸",
        "mood": "Petals · Breeze · Renewal",
        "description": "A lighter scene with drifting petals.",
        "effect": "petals",
        "overline": "THE SPRING EDITION",
        "accent": "#b5d99a",
        "months": [3]
    },

    "summer": {
        "key": "summer",
        "label": "Summer mode",
        "symbol": "☀️",
        "mood": "Sunshine · Warmth · Energy",
        "description": "Golden light, warm air, and subtle heat shimmer.",
        "effect": "heat",
        "overline": "THE SUMMER EDITION",
        "accent": "#ffc16d",
        "months": [4, 5, 6, 7, 8]
    },

    "monsoon": {
        "key": "monsoon",
        "label": "Monsoon mode",
        "symbol": "🌧️",
        "mood": "Rain · Rhythm · Reset",
        "description": "A deep-blue atmosphere with animated rainfall.",
        "effect": "rain",
        "overline": "THE MONSOON EDITION",
        "accent": "#7dc8d1",
        "months": [9, 10]
    },

    "autumn": {
        "key": "autumn",
        "label": "Autumn mode",
        "symbol": "🍂",
        "mood": "Cool Air · Falling Leaves · Ease",
        "description": "A calm scene with drifting autumn leaves.",
        "effect": "leaves",
        "overline": "THE AUTUMN EDITION",
        "accent": "#d7a16b",
        "months": [11]
    }

}


# ==================================================
# 6. SEASON HELPER
# ==================================================

def get_season_for_month(month: int) -> dict[str, Any]:
    """Find the visual season associated with a month."""

    for season in SEASONS.values():

        if month in season["months"]:

            return {
                key: value
                for key, value in season.items()
                if key != "months"
            }

    return get_season_for_month(12)


# ==================================================
# 7. HEALTH ENDPOINT
# ==================================================

@app.get("/", include_in_schema=False)
def root():
    return FileResponse(BASE_DIR / "index.html")


@app.get("/api/health")
def health():

    return {
        "status": "ok",
        "service": "Pranav Matham Portfolio API",
        "timestamp": datetime.now(TIMEZONE).isoformat()
    }


# ==================================================
# 8. SEASONAL WEATHER ENDPOINT
# ==================================================

@app.get("/api/season")
def get_season(month: int | None = None):

    now = datetime.now(TIMEZONE)

    selected_month = month if month is not None else now.month

    if not 1 <= selected_month <= 12:

        raise HTTPException(
            status_code=422,
            detail="Month must be between 1 and 12."
        )

    season = get_season_for_month(selected_month)

    return {
        **season,
        "month": selected_month,
        "month_name": calendar.month_name[selected_month],
        "year": now.year,
        "timezone": "Asia/Kolkata",
        "calendar_driven": True,
        "is_live_weather": False
    }


# ==================================================
# 9. PORTFOLIO API
# ==================================================

@app.get("/api/portfolio")
def get_portfolio():

    return {
        "profile": PROFILE,
        "projects": PROJECTS
    }


@app.get("/api/projects")
def get_projects(category: str | None = None):

    if category is None or category.lower() == "all":

        return {
            "count": len(PROJECTS),
            "projects": PROJECTS
        }

    filtered = [
        project
        for project in PROJECTS
        if project["category"] == category.lower()
    ]

    return {
        "count": len(filtered),
        "projects": filtered
    }


# ==================================================
# 10. CONTACT FORM MODEL
# ==================================================

class ContactPayload(BaseModel):

    name: str = Field(
        min_length=2,
        max_length=80
    )

    email: str = Field(
        min_length=5,
        max_length=254
    )

    message: str = Field(
        min_length=10,
        max_length=4000
    )

    website: str = Field(
        default="",
        max_length=200
    )

    @field_validator("name", "email", "message")
    @classmethod
    def strip_values(cls, value: str):

        return value.strip()

    @field_validator("name")
    @classmethod
    def validate_name(cls, value: str):

        if "\n" in value or "\r" in value:

            raise ValueError("Invalid name.")

        return value

    @field_validator("email")
    @classmethod
    def validate_email(cls, value: str):

        if not re.fullmatch(
            r"[^\s@]+@[^\s@]+\.[^\s@]+",
            value
        ):

            raise ValueError("Invalid email address.")

        return value


# ==================================================
# 11. BASIC RATE LIMITING
# ==================================================

REQUEST_HISTORY = defaultdict(deque)

RATE_LOCK = Lock()

RATE_LIMIT = 5

RATE_WINDOW = 600

def check_rate_limit(client_ip: str):

    now = time.monotonic()

    with RATE_LOCK:

        requests = REQUEST_HISTORY[client_ip]

        while requests and now - requests[0] > RATE_WINDOW:

            requests.popleft()

        if len(requests) >= RATE_LIMIT:

            raise HTTPException(
                status_code=429,
                detail="Too many requests. Please try again later."
            )

        requests.append(now)


# ==================================================
# 12. EMAIL CONFIGURATION — RESEND API
# ==================================================


def send_contact_email(payload: ContactPayload):

    api_key = os.getenv("RESEND_API_KEY")
    sender = os.getenv("RESEND_FROM_EMAIL")
    recipient = os.getenv("CONTACT_TO_EMAIL", PROFILE["email"])

    if not all([api_key, sender, recipient]):
        raise HTTPException(
            status_code=503,
            detail="Email service is not configured."
        )

    clean_name = " ".join(payload.name.split())

    email_payload = {
        "from": sender,
        "to": [recipient],
        "subject": f"Portfolio enquiry from {clean_name}",
        "reply_to": payload.email,
        "text": (
            "New message from your portfolio.\n\n"
            f"Name: {clean_name}\n"
            f"Email: {payload.email}\n\n"
            f"Message:\n{payload.message}"
        )
    }

    request = URLRequest(
        "https://api.resend.com/emails",
        data=json.dumps(email_payload).encode("utf-8"),
        headers={
            "Authorization": f"Bearer {api_key}",
            "Content-Type": "application/json"
        },
        method="POST"
    )

    try:
        with urlopen(request, timeout=15) as response:
            result = json.loads(
                response.read().decode("utf-8")
            )

            print(
                "Resend email accepted:",
                result.get("id", "No ID returned")
            )

    except HTTPError as error:
        details = error.read().decode(
            "utf-8",
            errors="replace"
        )

        print(
            f"Resend API error ({error.code}):",
            details[:500]
        )

        raise HTTPException(
            status_code=502,
            detail="Email delivery failed. Please email me directly."
        ) from error

    except (URLError, TimeoutError, OSError) as error:
        print(
            "Resend connection failed:",
            type(error).__name__
        )

        raise HTTPException(
            status_code=502,
            detail="Email service is temporarily unavailable."
        ) from error

# ==================================================
# 13. CONTACT API
# ==================================================

@app.post("/api/contact")
def submit_contact(
    payload: ContactPayload,
    request: Request
):

    # Ignore bot submissions caught by the hidden field.

    if payload.website:

        return {
            "ok": True,
            "message": "Thank you for your message."
        }

    client_ip = (
        request.client.host
        if request.client
        else "unknown"
    )

    check_rate_limit(client_ip)

    send_contact_email(payload)

    return {
        "ok": True,
        "message": (
            "Your message has been sent successfully. "
            "Thank you for reaching out!"
        )
    }

    # ==================================================
# 14. FRONTEND STATIC FILE SERVING
# ==================================================

# Serve folders containing portfolio assets.
app.mount(
    "/assets",
    StaticFiles(directory=str(BASE_DIR / "assets")),
    name="assets"
)

# Allow only public frontend file types from the project root.
PUBLIC_EXTENSIONS = {
    ".css",
    ".js",
    ".png",
    ".jpg",
    ".jpeg",
    ".webp",
    ".gif",
    ".svg",
    ".ico",
    ".pdf",
    ".woff",
    ".woff2",
    ".ttf",
    ".otf"
}


@app.get("/{asset_name}", include_in_schema=False)
def serve_frontend_assets(asset_name: str):

    # Prevent hidden files and path traversal.
    if (
        asset_name.startswith(".")
        or "/" in asset_name
        or "\\" in asset_name
    ):
        raise HTTPException(
            status_code=404,
            detail="File not found"
        )

    file_path = (BASE_DIR / asset_name).resolve()

    if (
        file_path.parent != BASE_DIR
        or file_path.suffix.lower() not in PUBLIC_EXTENSIONS
        or not file_path.is_file()
    ):
        raise HTTPException(
            status_code=404,
            detail="File not found"
        )

    return FileResponse(file_path)