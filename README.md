# AI Therapy Companion - Project Structure

This project is a microservices-based AI therapy application.

## Directory Structure

- `mobile/`: React Native (Expo) frontend application.
- `backend-ts/`: Express.js & TypeScript main backend for business logic and context store.
- `ml-service/`: Python (FastAPI) service for AI models (LLM, STT, TTS).

## Getting Started

### Backend (TS)
1. `cd backend-ts`
2. `npm install`
3. `npm run dev`

### ML Service (Python)
1. `cd ml-service`
2. `source venv/bin/activate`
3. `pip install -r requirements.txt`
4. `uvicorn src.main:app --reload`

### Mobile (React Native)
1. `cd mobile`
2. `npm install`
3. `npx expo start`
