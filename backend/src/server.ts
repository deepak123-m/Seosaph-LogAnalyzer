import http from 'http';
import { Server } from 'socket.io';
import app from './app';
import { Log } from './models/Log';
import { logInterval } from './app';

const PORT = process.env.PORT || 5000;
const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: "http://localhost:3000" }
});

io.on('connection', (socket) => {
  console.log('Client connected');
});

const POLL_INTERVAL = 1000; 
let lastTimestamp = new Date();

setInterval(async () => {
  try {
    const newLogs = await Log.find({
      timestamp: { $gt: lastTimestamp }
    }).sort({ timestamp: -1 });

    if (newLogs.length > 0) {
      newLogs.forEach(log => {
        io.emit('newLog', log);
      });
      lastTimestamp = newLogs[0].timestamp;
    }
  } catch (error) {
    console.error('Polling error:', error);
  }
}, POLL_INTERVAL);

process.on('SIGTERM', () => {
  clearInterval(logInterval);
  server.close(() => {
    console.log('Server closed');
    process.exit(0);
  });
});

server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});