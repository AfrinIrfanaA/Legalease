# LegalEase AI

LegalEase AI is a legal-support web application focused on Indian law. It provides legal information and tools such as an AI legal assistant, case assessment, lawyer discovery, document templates, and account settings.

> LegalEase AI is an informational tool, not a substitute for advice from a qualified lawyer.

## Features

- AI legal assistant and chat history
- Case assessment and success-prediction guidance
- Lawyer recommendations and lawyer portal
- Legal document templates and generator
- Legal knowledge quizzes
- User accounts, preferences, and saved activity

## Technology

- React, Vite, TypeScript, and Tailwind CSS
- Express and Node.js
- MongoDB for application data and session storage
- Groq API for AI-powered features

## Requirements

- Node.js 20.19 or newer
- npm
- MongoDB connection string (for example, a MongoDB Atlas cluster)
- Groq API key for AI-powered features

## Local development

1. Install dependencies:

   ```sh
   npm install
   ```

2. Copy `.env.example` to `.env` and set the values for your environment. Keep `.env` private and never commit it.

3. Start the development server:

   ```sh
   npm run dev
   ```

The application is served at `http://localhost:5000` by default.

## Environment variables

| Variable | Required | Description |
| --- | --- | --- |
| `MONGODB_URI` | Yes | MongoDB connection URI |
| `MONGODB_DB_NAME` | No | MongoDB database name; defaults to `legaleaseAi` |
| `SESSION_SECRET` | Yes for deployment | Long, random secret used to sign session cookies |
| `GROQ_API_KEY` | For AI features | API key used by Groq-powered features |
| `GROQ_MODEL` | No | Groq model name; defaults to `openai/gpt-oss-20b` |
| `PORT` | No | HTTP port; defaults to `5000` and is usually set by the host |

Set secrets through your deployment provider's environment-variable settings rather than committing them to this repository.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Run the development server |
| `npm run check` | Run the TypeScript compiler |
| `npm run build` | Build the frontend and production server |
| `npm start` | Start the production server |

## Deployment

### Deploy the full application to Render

The current production build packages the Vite frontend and Express API together. A single Render **Web Service** is the simplest deployment:

1. Create a Web Service connected to this GitHub repository.
2. Use the repository root as the service root directory.
3. Set the build command to `npm ci && npm run build`.
4. Set the start command to `npm start`.
5. Add `MONGODB_URI` and a strong, unique `SESSION_SECRET` in Render's environment settings. Add `GROQ_API_KEY` to enable AI-powered features; set `MONGODB_DB_NAME` or `GROQ_MODEL` only if you want values other than their defaults.
6. Configure MongoDB Atlas network access so the Render service can connect.

The server listens on the host-provided `PORT` and binds to all network interfaces. The same service serves both the API and the built frontend.

### Using Vercel for the frontend and Render for the API

The repository includes a Vercel configuration for deploying the static frontend while proxying `/api/...` requests to the Render service at `https://legalease-g6xd.onrender.com`. The proxy keeps API requests on the Vercel origin, which lets the app use its existing relative API URLs and session cookies.

1. Deploy the full application to Render using the steps above and confirm the service is available.
2. Import this repository into Vercel.
3. Use the repository root, set the build command to `npm run build`, and set the output directory to `dist/public`. The repository's `vercel.json` also declares these build settings.
4. Deploy. Keep `MONGODB_URI`, `SESSION_SECRET`, and `GROQ_API_KEY` in Render's environment settings; they are used by the Express API, not the static frontend.
5. Test registration and login on the Vercel deployment. If using a custom domain, add it to the Vercel project after the deployment is working.

Deploying the full application as one Render Web Service remains the simpler option.
