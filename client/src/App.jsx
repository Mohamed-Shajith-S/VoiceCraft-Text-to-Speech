import { useState, useRef, useEffect } from 'react'
import './App.css'

function App() {
  const [text, setText] = useState('')
  const [language, setLanguage] = useState('en')
  const [audioUrl, setAudioUrl] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [error, setError] = useState('')

  const audioRef = useRef(null)

  // Clean up generated audio when the component is removed
  useEffect(() => {
    return () => {
      if (audioUrl) {
        URL.revokeObjectURL(audioUrl)
      }
    }
  }, [audioUrl])

  // Generate speech using Python FastAPI backend
  const generateSpeech = async () => {
    if (!text.trim()) {
      setError('Please enter some text first!')
      return
    }

    setIsLoading(true)
    setError('')
    setIsSpeaking(false)

    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current.currentTime = 0
    }

    if (audioUrl) {
      URL.revokeObjectURL(audioUrl)
      setAudioUrl('')
    }

    try {
      const response = await fetch(
        'http://127.0.0.1:8000/api/tts',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            text: text,
            language: language
          })
        }
      )

      if (!response.ok) {
        const message = await response.text()
        throw new Error(message || 'Speech generation failed')
      }

      const audioBlob = await response.blob()

      if (!audioBlob.size) {
        throw new Error('The generated audio file is empty.')
      }

      const newAudioUrl = URL.createObjectURL(audioBlob)
      setAudioUrl(newAudioUrl)

    } catch (err) {
      setError(
        'Unable to generate speech. Please check whether the Python backend is running.'
      )
      console.error(err)
    } finally {
      setIsLoading(false)
    }
  }

  // Stop generated audio
  const stopSpeech = () => {
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current.currentTime = 0
    }

    setIsSpeaking(false)
  }

  return (
    <div className="app">

      <header className="header">
        <h1>VoiceCraft</h1>
        <p>Transform your text into speech</p>
      </header>

      <main className="container">

        <h2>Text to Speech Converter</h2>

        <p className="description">
          Enter your text, choose a language and generate speech.
        </p>

        <label>Enter your text</label>

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type or paste your text here..."
          rows="8"
        />

        <div className="settings">

          <div>
            <label>Select Language</label>

            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
            >
              <option value="en">English</option>
              <option value="ta">Tamil</option>
              <option value="hi">Hindi</option>
              <option value="fr">French</option>
              <option value="es">Spanish</option>
              <option value="de">German</option>
              <option value="ar">Arabic</option>
            </select>
          </div>

          <div>
            <label>Characters: {text.length}</label>
            <p>Enter your text to generate an MP3 audio file.</p>
          </div>

        </div>

        <div className="buttons">

          <button
            className="generate"
            onClick={generateSpeech}
            disabled={isLoading}
          >
            {isLoading ? 'Generating...' : 'Generate Speech'}
          </button>

          <button
            className="stop"
            onClick={stopSpeech}
            disabled={!audioUrl}
          >
            Stop
          </button>

        </div>

        {isLoading && (
          <p className="status">
            Generating your speech. Please wait...
          </p>
        )}

        {error && (
          <p className="error">
            {error}
          </p>
        )}

        {audioUrl && (
          <div className="audio-section">

            <h3>Your Generated Speech</h3>

            <audio
              ref={audioRef}
              controls
              src={audioUrl}
              onPlay={() => setIsSpeaking(true)}
              onPause={() => setIsSpeaking(false)}
              onEnded={() => setIsSpeaking(false)}
            />

            <a
              href={audioUrl}
              download="voicecraft.mp3"
            >
              Download MP3
            </a>

          </div>
        )}

        {!isLoading && !error && (
          <p className="status">
            {isSpeaking
              ? 'Speaking...'
              : 'Ready to convert your text.'}
          </p>
        )}

      </main>

      <footer>
        <p>VoiceCraft – Text to Speech Application</p>
      </footer>

    </div>
  )
}

export default App