from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from pydantic import BaseModel
from gtts import gTTS
from starlette.background import BackgroundTask
import tempfile
import os

app = FastAPI(title="VoiceCraft Text-to-Speech API")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Allow communication with our React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class SpeechRequest(BaseModel):
    text: str
    language: str = "en"

@app.get("/")
def home():
    return {"message": "VoiceCraft Backend is running!"}

@app.post("/api/tts")
def generate_speech(request: SpeechRequest):

    if not request.text.strip():
        raise HTTPException(
            status_code=400,
            detail="Text cannot be empty"
        )

    file = tempfile.NamedTemporaryFile(
        suffix=".mp3",
        delete=False
    )
    file_path = file.name
    file.close()

    try:
        speech = gTTS(
            text=request.text,
            lang=request.language
        )

        speech.save(file_path)

        return FileResponse(
            path=file_path,
            media_type="audio/mpeg",
            filename="voicecraft.mp3",
            background=BackgroundTask(os.remove, file_path)
        )

    except Exception as error:
        if os.path.exists(file_path):
            os.remove(file_path)

        raise HTTPException(
            status_code=500,
            detail=f"Speech generation failed: {str(error)}"
        )