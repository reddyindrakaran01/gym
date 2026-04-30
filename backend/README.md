# Backend for Gym Landing Page

This backend provides a lightweight API for the frontend and can serve the built static site from `../frontend/dist`.

## Setup

1. Navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file from the example:
   ```bash
   copy .env.example .env
   ```
4. Start the backend in development mode:
   ```bash
   npm run dev
   ```

## Environment

The backend supports database storage and optional email notifications using SMTP.

Example `.env` values:

```env
PORT=5000
CORS_ORIGINS=http://localhost:4173
DB_FILE=data/backend.db
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-smtp-user
SMTP_PASS=your-smtp-password
SMTP_FROM="Gym Landing <no-reply@example.com>"
NOTIFICATION_EMAIL=owner@example.com
```

## API Endpoints

- `GET /api/health` - health check
- `POST /api/contact` - accepts JSON `{ name, email, message }`

The backend persists contact submissions in a local JSON file and will send a notification email when SMTP is configured.

## Production

Build the frontend into `../frontend/dist` and start the backend with:

```bash
npm run build
npm start
```
