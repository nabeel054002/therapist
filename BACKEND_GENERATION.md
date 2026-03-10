# Backend Generation Requirements: AI Therapy Companion

This document outlines the requirements and structure for the backend of the AI Therapy Companion application.

## 1. Overview
The backend serves as an orchestrator between the mobile client and the ML service. It handles authentication, session management, context storage, and real-time voice relay.

## 2. Technical Stack
- **Language**: TypeScript
- **Runtime**: Node.js
- **Framework**: Express.js
- **Real-time Communication**: Socket.io (for client-facing) and WebSockets (for ML service relay).

## 3. Core Functionalities

### A. Real-time Voice Relay
- **Socket.io Events**:
    - `audio-chunk`: Receives raw PCM audio chunks from the mobile client.
    - `ai-response`: Emits transcription, text response, and audio response back to the client.
- **Relay Logic**:
    - Establish a WebSocket connection to the ML service (`ws://localhost:8000/ws/voice`).
    - Buffer and stream audio chunks to the ML service.
    - Parse responses from the ML service and broadcast them to the correct Socket.io client.

### B. Context Store API
- **Endpoint**: `GET /api/context/:userId`
- **Responsibility**: Retrieve past session summaries, mood trends, and clinical risk scores.
- **Schema**:
    ```json
    {
      "userId": "string",
      "recentSessions": [
        { "date": "ISO8601", "mood": "string", "summary": "string" }
      ],
      "riskScore": "float"
    }
    ```

### C. Emergency Dispatcher Relay
- **Endpoint**: `POST /api/emergency/dispatch`
- **Responsibility**: Triggered by the mobile app or ML crisis detection. Initiates communication with emergency services with full session context.

## 4. Environment & Dependencies
- `express`: Web framework.
- `socket.io`: Real-time bidirectional event-based communication.
- `ws`: WebSocket client for ML service communication.
- `ts-node-dev`: Development environment for TypeScript.

## 5. Security Considerations
- **Encryption**: All therapeutic data must be encrypted in transit using TLS.
- **PII Handling**: Ensure that user identity is handled according to HIPAA/GDPR standards if applicable.

## 6. Development Workflow
1. Start the ML Service first.
2. Start the Backend-TS.
3. Use the `test_voice_pipeline.js` script to verify the full flow.
