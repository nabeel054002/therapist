# System Architecture: AI Therapy Companion

## 1. High-Level Overview
The system follows a microservices architecture to ensure scalability, separation of concerns, and low-latency processing for real-time voice interactions.

```
[Mobile App (React Native)]
      |
      | (WebSocket - Real-time Audio)
      v
[Main Backend (Node.js/TypeScript)] <---> [Database (PostgreSQL/Redis)]
      |
      | (gRPC / WebSocket)
      v
[ML Service (Python/FastAPI)] <---> [LLM / STT / TTS Models]
```

## 2. Component Breakdown

### A. Frontend (React Native)
- **Voice Engine**: Handles audio recording and playback streaming.
- **State Management**: Manages session history and emergency triggers.
- **UI/UX**: Minimalist design with waveform visualization for voice feedback.

### B. Main Backend (TypeScript/Node.js)
- **API Gateway**: Handles authentication, user profiles, and session management.
- **Context Store**: Manages the persistence of session summaries and metadata.
- **Dispatcher Logic**: Orchestrates the "One-Tap Emergency" and AI-to-Dispatcher communication.
- **WebSocket Manager**: Manages persistent connections for real-time voice.

### C. ML Service (Python/FastAPI)
- **STT (Speech-to-Text)**: Faster-Whisper or Deepgram for low-latency transcription.
- **LLM (Core Brain)**: Llama-3 (via Ollama) or OpenAI GPT-4o, fine-tuned/prompted for NCMHCE clinical alignment.
- **TTS (Text-to-Speech)**: ElevenLabs or Piper for natural, low-latency voice generation.
- **Logic Engine**: Specifically handles the "Crisis Detection" and "Therapeutic Framework" (CBT/DBT).

## 3. Real-Time Voice Pipeline (The "Wow" Factor)
To achieve <500ms latency:
1. **Audio Streaming**: Mobile app streams small chunks (20-50ms) of audio via WebSockets.
2. **Streaming STT**: The ML service transcribes audio on-the-fly.
3. **Token Streaming**: The LLM starts generating text as soon as the first sentence is transcribed.
4. **Interleaved TTS**: The TTS service starts generating audio chunks as tokens arrive from the LLM.
5. **Playback**: The Mobile app receives and plays audio chunks immediately.

## 4. Context Store & Security
- **Encryption**: All therapeutic data is encrypted at rest and in transit (AES-256).
- **Redaction**: PII (Personally Identifiable Information) is redacted before being sent to external LLM providers if necessary.
- **Export**: Generates PDF/JSON reports for human therapists via a secure digital dashboard.

## 5. Emergency Protocol
1. **Trigger**: User taps "Emergency" or AI detects high-risk speech.
2. **Context Injection**: The system packages the current "Session Context" (Location, Recent Sentiment, Crisis Type).
3. **AI Relay**: The ML service uses a specialized "Dispatcher Prompt" to initiate a call/message to emergency services.
