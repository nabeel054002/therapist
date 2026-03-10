const io = require('socket.io-client');
const fs = require('fs');

const socket = io('http://localhost:3000');

socket.on('connect', () => {
  console.log('Connected to Backend TS');

  // Read the raw audio file
  const audioData = fs.readFileSync('sample_user_input.raw');

  console.log('Sending audio chunk...');
  socket.emit('audio-chunk', audioData);
});

socket.on('ai-response', (data) => {
  console.log('Received AI Response:');
  console.log('Transcription:', data.transcription);
  console.log('AI Response:', data.ai_response);
  if (data.audio) {
    console.log('Audio received (base64 string, length):', data.audio.length);
    // Save the received audio to verify TTS
    const audioBuffer = Buffer.from(data.audio, 'base64');
    fs.writeFileSync('ai_response_output.mp3', audioBuffer);
    console.log('Saved AI response to ai_response_output.mp3');
  }

  // After receiving a response, we can close the connection
  socket.disconnect();
  process.exit(0);
});

socket.on('connect_error', (err) => {
  console.error('Connection Error:', err);
  process.exit(1);
});

// Set a timeout in case we don't get a response
setTimeout(() => {
  console.error('Test timed out');
  process.exit(1);
}, 30000);
