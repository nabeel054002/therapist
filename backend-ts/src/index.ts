import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import WebSocket from 'ws';

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: { origin: "*" }
});

app.use(express.json());

// Context Store Endpoint
app.get('/api/context/:userId', (req, res) => {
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
  res.json({ status: 'Dispatching', relayId: 'RELAY-123' });
});

const ML_SERVICE_WS_URL = 'ws://localhost:8000/ws/voice';

io.on('connection', (socket) => {
  console.log('Client connected for voice session:', socket.id);

  let mlSocket: WebSocket | null = null;

  const connectToMLService = () => {
    mlSocket = new WebSocket(ML_SERVICE_WS_URL);

    mlSocket.on('open', () => {
      console.log('Connected to ML Service');
    });

    mlSocket.on('message', (data) => {
      const response = JSON.parse(data.toString());
      socket.emit('ai-response', response);
    });

    mlSocket.on('error', (err) => {
      console.error('ML Service WebSocket Error:', err);
    });

    mlSocket.on('close', () => {
      console.log('Disconnected from ML Service');
      mlSocket = null;
    });
  };

  connectToMLService();

  socket.on('audio-chunk', (chunk: Buffer) => {
    if (mlSocket && mlSocket.readyState === WebSocket.OPEN) {
      mlSocket.send(chunk);
    } else {
      console.warn('ML Service not connected, dropping chunk');
    }
  });

  socket.on('disconnect', () => {
    console.log('Client disconnected');
    if (mlSocket) {
      mlSocket.close();
    }
  });
});

const PORT = process.env.PORT || 3000;
httpServer.listen(PORT, () => {
  console.log(`Backend TS running on port ${PORT}`);
});
