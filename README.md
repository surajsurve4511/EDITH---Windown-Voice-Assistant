<<<<<<< HEAD
Edith: Project Summary

Edith is an AI-based voice assistant designed to enhance user interaction with digital devices, similar to Jarvis. The assistant processes voice commands, searches the web for information, and reads the results aloud to the user.

Key features of Edith include:

Speech Recognition: Converts spoken language into text using advanced algorithms for accurate transcription.
Natural Language Understanding: Analyzes user queries to determine intent and extract key phrases.
Web Search Integration: Utilizes search engine APIs to retrieve relevant information based on user queries.
Text-to-Speech (TTS): Converts text from search results into natural-sounding speech for user playback.
Gemini API Integration: Incorporates the Gemini API for enhanced response accuracy, providing precise answers to user questions.
Application Control: Opens applications on the user's device via voice commands.
Task Management: Adds tasks to a file for easy tracking and organization.
Edith aims to create a seamless, hands-free user experience by leveraging cutting-edge AI technologies, making it an ideal companion for everyday digital tasks.



###
The main folder is " edith "
Please Ignore other folders.
=======
# 🕶️ EDITH — Iron Man JARVIS Windows Voice Assistant (Eel GUI)

> Futuristic, voice-activated desktop assistant for Windows inspired by Iron Man's JARVIS and EDITH, featuring an interactive Eel HTML/CSS glowing circular HUD, multiprocessing wake-word listener, and system automation routines.

---

## 📐 System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                 Multiprocessing Orchestrator (`run.py`)     │
│  ┌─────────────────────────┐     ┌───────────────────────┐  │
│  │ Process 1: JARVIS UI    │     │ Process 2: Hotword    │  │
│  │ & Command Execution     │     │ Wake Listener         │  │
│  │ (`main.py` + Eel Engine)│     │ (`engine/features.py`)│  │
│  └────────────┬────────────┘     └───────────▲───────────┘  │
└───────────────┼──────────────────────────────┼──────────────┘
                │                              │ Wake Trigger
                ▼                              │
┌──────────────────────────────────────────────┴──────────────┐
│                 Interactive HUD & Speech Engine             │
│  ┌───────────────────────────────────────────────────────┐  │
│  │ Eel Framework Bridge (Python <-> Chromium / Chrome)   │  │
│  │ Glowing Cyberpunk Arc Reactor Canvas (`www/`)         │  │
│  │ Text-to-Speech Voice Synthesis (`pyttsx3`)            │  │
│  │ Microphone Audio Capture (`SpeechRecognition`)        │  │
│  └───────────────────────────┬───────────────────────────┘  │
└──────────────────────────────┼──────────────────────────────┘
                               │
                               ▼
┌─────────────────────────────────────────────────────────────┐
│                 Desktop Automation & Services               │
│  ┌─────────────────────────┐     ┌───────────────────────┐  │
│  │ System Task Automation  │     │ External Device &     │  │
│  │ (Apps, Media, Browser)  │     │ Telephony Bridge      │  │
│  └─────────────────────────┘     └───────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

---

## ✨ Key Features

- **Futuristic Iron Man HUD**: Cyberpunk holographic interface built with HTML5, CSS3 animations, and Web Audio, rendered through the Python Eel desktop framework.
- **Concurrent Hotword Wake Detection**: Dedicated background process continuously monitoring the microphone stream for the wake trigger ("Jarvis" / "Edith").
- **Speech Synthesis & Acoustic Feedback**: Natural voice feedback via `pyttsx3` with dynamic rate and pitch tuning, alongside cinematic startup audio cues.
- **Desktop System Automation**: Launch applications (browser, IDE, Spotify), search Wikipedia, play media, and query real-time weather and time.
- **Low-Latency Inter-Process Communication**: Clean process lifecycle management with graceful termination handling in `run.py`.

---

## 💻 Tech Stack

| Category | Technology | Description |
|---|---|---|
| **Language** | Python 3.8+ | Primary backend and automation language |
| **Desktop GUI Engine** | Eel | Lightweight Python library for HTML/JS GUIs |
| **Speech Recognition** | SpeechRecognition & PyAudio | Real-time microphone acoustic stream capture |
| **Voice Synthesis** | pyttsx3 | Offline multi-platform text-to-speech engine |
| **Frontend UI** | HTML5, CSS3, JavaScript | Holographic circular reactor interface |
| **Process Management** | Python `multiprocessing` | Dual-thread/process concurrent listener |

---

## 📋 Prerequisites & System Requirements

- **Operating System**: Windows 10 / 11
- **Python**: v3.8 through v3.11
- **Google Chrome / Edge**: Installed (used by Eel for UI rendering)
- **Working Microphone and Speakers/Headphones**
- **PyAudio Pre-compiled Wheels**: If installing on Windows, use `pip install PyAudio` or grab the corresponding `.whl` from Christoph Gohlke's repository.

---

## 🚀 Installation & Quickstart

```bash
# 1. Navigate to the EDITH workspace
cd "/home/suraj/Suraj/MY_OS/EDITH---Windown-Voice-Assistant-main"

# 2. Set up Python virtual environment
python -m venv venv
source venv/Scripts/activate  # On Windows command prompt: venv\Scripts\activate

# 3. Install core dependencies
pip install eel pyttsx3 SpeechRecognition PyAudio wikipedia pyautogui

# 4. Navigate into the application folder
cd edith

# 5. Launch EDITH / JARVIS with concurrent hotword detection
python run.py

# Alternatively, launch the standalone UI without background hotword:
python main.py
```

---

## 📂 Directory Structure

```
EDITH---Windown-Voice-Assistant-main/
├── lambo-start-up-sound-26364.mp3   # Cinematic engine startup sound effect
├── SONG.mp4                         # Media demonstration video
├── edith/                           # Core application package
│   ├── main.py                      # Eel UI initialization and route handlers
│   ├── run.py                       # Multiprocessing runner (UI + Hotword listener)
│   ├── device.bat                   # ADB / external device bridge batch script
│   ├── engine/                      # Command execution, audio features, hotword detection
│   │   ├── config.py                # Assistant settings and voice parameters
│   │   ├── core.py                  # Primary NLP intent router and automation
│   │   ├── db.py                    # SQLite contact and preferences storage
│   │   └── features.py              # Hotword wake detection listener
│   └── www/                         # Holographic web GUI assets (HTML/CSS/JS)
│       ├── index.html               # Arc reactor circular HUD
│       ├── style.css                # Glowing cyberpunk animation styles
│       └── main.js                  # Frontend audio visualization & Eel calls
```

---

## 👤 Author & Attribution

- **Author**: Suraj Prakash Surve
- **Project**: EDITH / JARVIS Desktop Voice Assistant
- **License**: Open-Source under the [MIT License](LICENSE)
>>>>>>> 433830a (Automated Teamwork Commit (Docs & Sync))
