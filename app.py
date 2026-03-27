from flask import Flask, render_template, request, jsonify
import os
from dotenv import load_dotenv
import google.generativeai as genai
from flask_cors import CORS

load_dotenv()

app = Flask(__name__)
CORS(app)

messages = [{"role": "system", "content": "You are a helpful personal AI assistant."}]

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/chat", methods=["POST"])
def chat():
    global messages
    user_message = request.json["message"]
    
    messages.append({"role": "user", "content": user_message})
    
    api_key = os.getenv('GEMINI_API_KEY')
    if not api_key:
        reply = "GEMINI_API_KEY not found in .env. Add GEMINI_API_KEY=your_key and restart."
        messages.append({"role": "assistant", "content": reply})
        return jsonify({"reply": reply})
    
    try:
        genai.configure(api_key=api_key)
        model = genai.GenerativeModel('models/gemini-2.0-flash')
        
        # Build prompt from conversation history
        prompt = "\n".join([f"{m['role'].title()}: {m['content']}" for m in messages])
        
        response = model.generate_content(prompt)
        reply = response.text
        
        messages.append({"role": "assistant", "content": reply})
        
        # Trim history to keep recent 20 exchanges
        if len(messages) > 21:
            messages = messages[-20:]
        
        return jsonify({"reply": reply})
    except Exception as e:
        reply = f"Error: {str(e)}"
        messages.append({"role": "assistant", "content": reply})
        return jsonify({"reply": reply})

if __name__ == "__main__":
    app.run(debug=True, port=5000)
