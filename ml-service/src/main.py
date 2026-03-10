from fastapi import FastAPI, WebSocket
import whisper
import numpy as np
import io
import os
import base64
from gtts import gTTS
import tempfile

app = FastAPI()

# Load Whisper model
# Note: In production, use a streaming-capable implementation like Faster-Whisper
model = whisper.load_model("base")

# Therapeutic LLM Logic (NCMHCE-Aligned Mock)
def get_therapeutic_response(user_text: str) -> str:
    user_text = user_text.lower()
    if "anxious" in user_text or "anxiety" in user_text:
        return "I hear that you're feeling anxious. Can you tell me more about what's physically happening in your body right now?"
    elif "sad" in user_text or "depressed" in user_text:
        return "It sounds like you're carrying a heavy weight. I'm here with you. What do you think that sadness is trying to tell us today?"
    elif "help" in user_text or "hurt" in user_text:
        return "I'm hearing that you're in a lot of pain. I want to make sure you're safe. Are you in a place where you can talk to someone safely?"
    else:
        return "Thank you for sharing that with me. How does it feel to put those thoughts into words?"

def text_to_speech_base64(text: str) -> str:
    tts = gTTS(text=text, lang='en')
    with tempfile.NamedTemporaryFile(delete=False, suffix=".mp3") as fp:
        temp_filename = fp.name
        tts.save(temp_filename)

    with open(temp_filename, "rb") as audio_file:
        encoded_string = base64.b64encode(audio_file.read()).decode('utf-8')

    os.unlink(temp_filename)
    return encoded_string

@app.get("/")
def read_root():
    return {"status": "ML Service Active", "target": "NCMHCE-Alignment"}

@app.websocket("/ws/voice")
async def websocket_endpoint(websocket: WebSocket):
    await websocket.accept()
    print("Voice stream connected")
    try:
        while True:
            # Receive audio bytes from the client
            audio_bytes = await websocket.receive_bytes()

            if not audio_bytes:
                continue

            # MVP logic: Convert bytes to numpy array
            # Assuming 16kHz mono 16-bit PCM
            audio_np = np.frombuffer(audio_bytes, dtype=np.int16).astype(np.float32) / 32768.0

            # Transcribe the current buffer
            result = model.transcribe(audio_np, fp16=False)
            text = result['text'].strip()

            if not text:
                continue

            # Get AI Response
            ai_response = get_therapeutic_response(text)

            # Generate TTS
            audio_base64 = text_to_speech_base64(ai_response)

            # Send transcription and audio back
            await websocket.send_json({
                "transcription": text,
                "ai_response": ai_response,
                "audio": audio_base64,
                "role": "therapist"
            })
    except Exception as e:
        print(f"Connection closed or error: {e}")

@app.post("/analyze-crisis")
async def analyze_crisis(text: str):
    is_crisis = "help" in text.lower() or "hurt" in text.lower()
    return {"is_crisis": is_crisis, "recommended_action": "911_RELAY" if is_crisis else "CONTINUE_THERAPY"}
