from fastapi import FastAPI, WebSocket
import whisper
import numpy as np
import io

app = FastAPI()

# Load Whisper model
# Note: In production, use a streaming-capable implementation like Faster-Whisper
model = whisper.load_model("base")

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

            # MVP logic: In a real app, use VAD (Voice Activity Detection)
            # to accumulate a meaningful buffer (e.g. 1-3 seconds) before transcribing.
            audio_np = np.frombuffer(audio_bytes, dtype=np.int16).astype(np.float32) / 32768.0

            # Transcribe the current buffer
            # Note: For real-time, consider using a sliding window approach
            result = model.transcribe(audio_np, fp16=False)
            text = result['text']

            # Send transcription back (placeholder for LLM response)
            await websocket.send_json({
                "transcription": text,
                "ai_response": f"I hear you saying: {text}. How does that make you feel?",
                "role": "therapist"
            })
    except Exception as e:
        print(f"Connection closed: {e}")

@app.post("/analyze-crisis")
async def analyze_crisis(text: str):
    is_crisis = "help" in text.lower() or "hurt" in text.lower()
    return {"is_crisis": is_crisis, "recommended_action": "911_RELAY" if is_crisis else "CONTINUE_THERAPY"}
