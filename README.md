VoiceCraft – Text-to-Speech Application

Project Overview

VoiceCraft is a web-based Text-to-Speech application that converts written text into spoken audio. Users can enter text, select a language, generate speech, listen to the generated audio and download it as an MP3 file.

Objectives

- Convert written text into speech.
- Support multiple languages.
- Provide an easy-to-use interface.
- Allow users to listen to generated speech.
- Allow MP3 audio downloads.

Features

- Text input.
- Multiple language selection.
- Text-to-speech generation.
- Audio playback.
- Stop audio playback.
- MP3 downloading.
- Character counter.
- Input validation and error messages.

Technologies Used

Frontend

- React.js
- Vite
- JavaScript
- CSS

Backend

- Python
- FastAPI
- Uvicorn
- gTTS

Project Structure

text-to-speech/
├── backend/
│   ├── main.py
│   └── requirements.txt
├── client/
│   └── src/
│       ├── App.jsx
│       └── App.css
├── .gitignore
└── README.md

Installation and Setup

1. Clone the Repository

git clone YOUR_GITHUB_REPOSITORY_URL

2. Backend Setup

cd text-to-speech/backend
python -m venv venv

Activate the environment on Windows:

venv\Scripts\activate

Install dependencies:

pip install -r requirements.txt

Start the backend:

python -m uvicorn main:app --reload

3. Frontend Setup

Open another terminal:

cd text-to-speech/client
npm install
npm run dev

Open the local frontend URL shown in the terminal.

API Endpoint

POST "/api/tts"

The API accepts text and a language code and returns generated MP3 audio.

Testing

The application has been tested for text-to-speech generation, audio playback and MP3 downloading. Additional validation and language tests are performed during project testing.

Limitations

- Speech generation requires an internet connection.
- Voice customization is not currently implemented.
- Speech speed customization is not currently implemented.

Future Enhancements

- Additional language support.
- Voice selection.
- Speech speed controls.
- User accounts and saved audio history.
- Cloud deployment.

Conclusion

VoiceCraft demonstrates the integration of a React frontend with a Python FastAPI backend to create a functional text-to-speech application.
