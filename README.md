# Gemini AI Chatbot

## Setup
1. Add your Gemini API key to .env:
   ```
   GEMINI_API_KEY=AIza...
   ```

2. Install deps (in venv):
   ```
   venv\\Scripts\\activate.bat
   pip install -r requirements.txt
   ```

3. Run:
   ```
   python app.py
   ```
   Open http://127.0.0.1:5000

## Deploy to Render/Heroku
1. git init, add remote GitHub
2. Push code
3. New Web Service, connect repo
4. Add env var GEMINI_API_KEY

## Deploy to Render
1. git init, add remote GitHub
2. Push code
3. New Web Service on render.com, connect repo
4. Add env var OPENAI_API_KEY

## Features
- ChatGPT-like UI with bubbles
- Conversation memory
- Dark mode
- Typing animation
