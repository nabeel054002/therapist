import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: { origin: "*" }
});

app.use(express.json());

// Context Store Endpoint
app.get('/api/context/:userId', (req, res) => {
  // Mock session data for the "Context Store"
  const mockContext = {
    userId: req.params.userId,
    recentSessions: [
      { date: '2025-03-01', mood: 'Anxious', summary: 'User discussed work-related stress and burnout.' },
      { date: '2025-03-03', mood: 'Calm', summary: 'Session focused on grounding techniques and sleep improvement.' }
    ],
    riskScore: 0.2
  };
  res.json(mockContext);
});

// Emergency Dispatcher Relay
app.post('/api/emergency/dispatch', (req, res) => {
  const { userId, context, location } = req.body;
  console.log(`EMERGENCY: Dispatching AI Relay for User ${userId} at ${location}`);
  // In a real scenario, this would trigger the AI-to-Dispatcher call logic
  res.json({ status: 'Dispatching', relayId: 'RELAY-123' });
});

import { io as clientIo } from 'socket.io-client';

const ML_SERVICE_WS = 'ws://localhost:8000/ws/voice';

io.on('connection', (socket) => {
  console.log('Client connected for voice session:', socket.id);

  // In a real production environment, we would use a more robust proxying
  // or a direct client-to-ML-service connection for lower latency.
  socket.on('audio-chunk', (chunk) => {
    // This is where we relay the audio chunk to the ML service.
    // console.log('Relaying audio chunk to ML service...');
  });

  socket.on('disconnect', () => {
    console.log('Client disconnected');
  });
});

const PORT = process.env.PORT || 3000;
httpServer.listen(PORT, () => {
  console.log(`Backend TS running on port ${PORT}`);
});
