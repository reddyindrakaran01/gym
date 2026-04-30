import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { saveContact } from './db.js';
import { sendNotification } from './mail.js';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = Number(process.env.PORT ?? 5001);
const CORS_ORIGINS = (process.env.CORS_ORIGINS ?? 'http://localhost:4173').split(',').map((value) => value.trim());

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || CORS_ORIGINS.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error('CORS policy: access denied'), false);
    },
    optionsSuccessStatus: 200,
  }),
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use((req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.url}`);
  next();
});

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    uptimeSeconds: Math.floor(process.uptime()),
    service: 'gym-landing-backend',
    timestamp: new Date().toISOString(),
  });
});

app.post('/api/contact', async (req, res) => {
  const { name, email, message } = req.body;

  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    return res.status(400).json({ error: 'Name, email, and message are required.' });
  }

  const normalizedEmail = email.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(normalizedEmail)) {
    return res.status(400).json({ error: 'Please provide a valid email address.' });
  }

  const contactRecord = {
    name: name.trim(),
    email: normalizedEmail,
    message: message.trim(),
    receivedAt: new Date().toISOString(),
  };

  try {
    const savedContact = saveContact(contactRecord);
    console.log('Contact submission stored:', savedContact);

    try {
      await sendNotification(savedContact);
    } catch (notifyError) {
      console.error('Failed to send notification email:', notifyError);
    }

    return res.status(201).json({
      message: 'Thank you! Your message has been received and will be reviewed shortly.',
      data: savedContact,
    });
  } catch (error) {
    console.error('Contact storage failed:', error);
    return res.status(500).json({ error: 'Failed to store contact submission.' });
  }
});

const frontendDistPath = path.resolve(__dirname, '../frontend/dist');
const frontendIndex = path.join(frontendDistPath, 'index.html');

if (fs.existsSync(frontendDistPath) && fs.existsSync(frontendIndex)) {
  app.use(express.static(frontendDistPath));
  app.get('*', (req, res) => res.sendFile(frontendIndex));
} else {
  app.get('/', (req, res) => {
    res.send('Backend is running. Build the frontend into ../frontend/dist to serve the web app.');
  });
}

app.use((error, req, res, next) => {
  console.error(error);
  res.status(500).json({
    error: 'Internal server error',
    message: process.env.NODE_ENV === 'production' ? undefined : error.message,
  });
});

app.listen(PORT, () => {
  console.log(`Backend server listening on port ${PORT}`);
  console.log(`Allowed CORS origins: ${CORS_ORIGINS.join(', ')}`);
});
