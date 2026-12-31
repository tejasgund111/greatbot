# GreatBot

> A full-stack AI agent workspace for creating configurable bots, running tool-enabled automation tasks, chatting with agents, and managing generated reports and images.

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Node.js](https://img.shields.io/badge/Node.js-ESM-339933?logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![OpenRouter](https://img.shields.io/badge/OpenRouter-AI-7137EE)](https://openrouter.ai/)
[![Browserbase](https://img.shields.io/badge/Browserbase-Cloud_Browser-000000)](https://www.browserbase.com/)

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Architecture](#project-architecture)
- [Project Folder Structure](#project-folder-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [API Documentation](#api-documentation)
- [Database Design](#database-design)
- [Screenshots and Demo](#screenshots-and-demo)
- [Available Scripts](#available-scripts)
- [Future Improvements](#future-improvements)
- [Contributing](#contributing)
- [License](#license)
- [Author](#author)

## Overview

GreatBot is a multi-agent automation and chat platform where users can create AI bots with custom instructions and optional capabilities. The application combines an OpenRouter-hosted language model with web search, cloud-browser automation, public HTTP requests, report generation, and image generation.

The project is designed for users who need to:

- Assign research or automation tasks to specialized bots.
- Chat with an agent using the same tool-calling engine used for background tasks.
- Track execution status, progress logs, browser activity, errors, and generated outputs.
- Store and download generated text, code, CSV, JSON, HTML, and image files.

The frontend is a protected React dashboard, while the Express backend manages authentication, MongoDB persistence, agent execution, external integrations, and private file storage.

## Features

### Implemented Features

- **Account authentication**
  - Signup, login, logout, and authenticated current-user lookup.
  - Passwords are hashed with bcrypt.
  - JWTs are stored in an HTTP-only cookie and expire after seven days.
- **Custom bot creation**
  - Two-step bot wizard.
  - Custom name, description, avatar, and system instructions.
  - Preconfigured bot templates for research, marketing, data analysis, coding, personal assistance, report writing, and image generation.
- **Selectable bot capabilities**
  - Web search.
  - Browser automation.
  - Public HTTP API requests.
  - Report and code-file generation.
  - OpenRouter image generation.
- **Bot chat**
  - Persistent chat sessions.
  - Last 100 chat messages are retained per session.
  - Assistant responses can display tool activity and generated files.
  - Chat history and chat-generated files can be cleared.
- **Background task execution**
  - Create tasks for a selected bot.
  - Track pending, running, completed, failed, and cancelled states.
  - Execution logs, tool calls, browser activity, duration, final results, and errors are persisted.
  - Cancel active tasks and retry failed or cancelled tasks.
  - Per-user concurrent task limit of three.
- **Dashboard and task management**
  - Bot and task counts.
  - Completed, running, failed, and total task statistics.
  - Recent bots and tasks.
  - Status filtering and task detail views.
- **Private file management**
  - Generated file content is stored as binary data in MongoDB.
  - Filter files by format.
  - Preview supported images inline.
  - Download or delete private files.
- **Markdown responses**
  - Assistant output is rendered as Markdown with GitHub-flavored Markdown support.
- **Protected frontend routes**
  - Login is required for dashboards, bots, chats, tasks, and files.

### Planned Features

The repository does not currently define a separate roadmap or include a formal planned-feature registry. Potential enhancements are listed in [Future Improvements](#future-improvements).

## Tech Stack

| Area | Technologies |
|---|---|
| Frontend | React 19, Vite 8, React Router 7, Tailwind CSS 4, Axios |
| UI | Lucide React icons, react-hot-toast, react-markdown, remark-gfm |
| Backend | Node.js ES modules, Express 5 |
| Database | MongoDB, Mongoose 9 |
| Authentication | bcrypt, JSON Web Tokens, HTTP-only cookies, cookie-parser |
| AI | Vercel AI SDK, OpenRouter AI SDK provider |
| Browser automation | Browserbase SDK, Browserbase Stagehand |
| Validation and configuration | Zod, dotenv |
| HTTP tooling | Axios |
| Development | Nodemon, npm |

## Project Architecture

GreatBot uses a separate Vite frontend and Express backend. The React application communicates with the backend through Axios. In local development, Vite proxies `/api` requests to the Express server.

```mermaid
flowchart LR
    User[User Browser] --> UI[React + Vite Frontend]
    UI -->|Axios /api requests| API[Express REST API]

    API --> Auth[JWT Cookie Authentication]
    API --> Bot[Bot Controllers]
    API --> Chat[Chat Controller]
    API --> Task[Task Controller]
    API --> Files[File Controller]

    Auth --> Mongo[(MongoDB)]
    Bot --> Mongo
    Chat --> Mongo
    Task --> Mongo
    Files --> Mongo

    Chat --> Agent[Unified Agent Engine]
    Task --> Agent
    Agent --> Model[OpenRouter Language Model]
    Agent --> Tools[Conditional Bot Tools]

    Tools --> Search[Browserbase Web Search]
    Tools --> Browser[Browserbase + Stagehand]
    Tools --> HTTP[Public HTTP APIs]
    Tools --> Reports[Report / Code File Storage]
    Tools --> Images[OpenRouter Image Model]

    Reports --> Mongo
    Images --> Mongo
```

### Request Flow

1. The user signs up or logs in.
2. The server issues a signed JWT and stores it in an HTTP-only `token` cookie.
3. Protected API routes verify the cookie, load the user, and attach it to `req.user`.
4. Bot settings determine which agent tools are available.
5. The agent engine sends chat or task instructions to the configured OpenRouter model.
6. The model can call enabled tools for web search, browser navigation, HTTP requests, report generation, or image generation.
7. Task progress is stored in MongoDB and can be polled through the task detail endpoint.
8. Generated files are stored in MongoDB and exposed through authenticated download/preview routes.

## Project Folder Structure

```text
greatbot/
├── README.md
├── data.excalidraw
├── client/
│   ├── public/
│   │   ├── character_1.png ... character_9.png
│   │   ├── favicon.svg
│   │   ├── logo.svg
│   │   └── pattern.svg
│   ├── src/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   ├── main.jsx
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── layout/
│   │   │   └── ui/
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── pages/
│   │   └── services/
│   │       └── api.js
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
└── server/
    ├── server.js
    ├── package.json
    ├── config/
    │   ├── aiProvider.js
    │   └── db.js
    ├── controllers/
    ├── data/
    │   └── assets.js
    ├── middleware/
    ├── models/
    ├── routes/
    └── services/
```

| Path | Purpose |
|---|---|
| `client/src/pages/` | Dashboard, login, bot management, chat, task, and file views |
| `client/src/context/AuthContext.jsx` | Session state and login/signup/logout actions |
| `client/src/services/api.js` | Axios API client and file download URL helper |
| `client/src/components/` | Shared layout and reusable UI components |
| `server/server.js` | Express setup, middleware, route registration, database connection, and startup |
| `server/routes/` | REST endpoint declarations |
| `server/controllers/` | Request and response logic |
| `server/middleware/auth.js` | JWT cookie verification |
| `server/models/` | Mongoose schemas |
| `server/services/agentEngine.js` | Unified AI chat/task execution loop |
| `server/services/toolRegistry.js` | Conditional tool definitions |
| `server/services/browserService.js` | Browserbase search and cloud-browser operations |
| `server/services/storageService.js` | MongoDB-backed file storage |
| `server/config/aiProvider.js` | OpenRouter language and image model configuration |
| `data.excalidraw` | Project design or diagram source |

## Getting Started

### Prerequisites

- Node.js and npm
- A MongoDB database (local MongoDB or MongoDB Atlas)
- An OpenRouter API key
- Optional: Browserbase API key and project ID for web search or browser automation
- An account with appropriate access to any external public APIs used through the HTTP tool

The package files do not declare Node.js version constraints.

### 1. Clone the Repository

```bash
git clone https://github.com/tejasgund111/greatbot.git
cd greatbot
```

### 2. Install Dependencies

Install frontend and backend dependencies separately:

```bash
cd client
npm install

cd ../server
npm install
cd ..
```

### 3. Configure Environment Variables

Create `server/.env` and `client/.env` using the templates below. Do not commit real credentials.

### 4. Start the Backend

From the `server` directory:

```bash
npm start
```

The server listens on `http://localhost:3000` by default. To run with Nodemon:

```bash
npm run server
```

### 5. Start the Frontend

In a separate terminal, from the `client` directory:

```bash
npm run dev
```

Vite serves the client on `http://localhost:5173` and proxies `/api` requests to `http://localhost:3000`.

Open `http://localhost:5173` in a browser.

### 6. Build the Frontend

```bash
cd client
npm run build
npm run preview
```

The production build is generated in `client/dist/`.

## Environment Variables

### Server: `server/.env`

| Variable | Required | Purpose |
|---|---:|---|
| `MONGODB_URI` | Yes | MongoDB connection string |
| `JWT_SECRET` | Yes | Secret used to sign and verify JWTs |
| `CLIENT_URL` | Yes | Allowed frontend origin for CORS |
| `PORT` | No | Express server port; defaults to `3000` |
| `NODE_ENV` | No | Set to `production` to enable secure cookies |
| `OPENROUTER_API_KEY` | For AI features | OpenRouter API key |
| `OPENROUTER_MODEL_NAME` | For AI features | Language model identifier |
| `OPENROUTER_BASE_URL` | No | Optional OpenRouter-compatible API base URL |
| `OPENROUTER_IMAGE_MODEL` | For image generation | OpenRouter image model identifier |
| `BROWSERBASE_API_KEY` | For search/browser tools | Browserbase API key |
| `BROWSERBASE_PROJECT_ID` | No | Browserbase project identifier |

### Frontend: `client/.env`

| Variable | Required | Purpose |
|---|---:|---|
| `VITE_API_BASE_URL` | No | API origin. Leave empty when using Vite's `/api` proxy |

### `.env.example`

```dotenv
# server/.env
MONGODB_URI=mongodb://127.0.0.1:27017/greatbot
JWT_SECRET=replace-with-a-long-random-secret
CLIENT_URL=http://localhost:5173
PORT=3000
NODE_ENV=development

OPENROUTER_API_KEY=your-openrouter-api-key
OPENROUTER_MODEL_NAME=provider/model-name
OPENROUTER_BASE_URL=
OPENROUTER_IMAGE_MODEL=provider/image-model-name

BROWSERBASE_API_KEY=your-browserbase-api-key
BROWSERBASE_PROJECT_ID=your-browserbase-project-id

# client/.env
VITE_API_BASE_URL=
```

For a deployed frontend, set `VITE_API_BASE_URL` to the backend origin and set `CLIENT_URL` to the deployed frontend origin.

## API Documentation

All routes except signup and login require authentication through the HTTP-only `token` cookie. The browser client uses `withCredentials: true`.

### Root

| Method | Route | Authentication | Description |
|---|---|---|---|
| `GET` | `/` | No | Returns `Server is live` |

### Authentication

| Method | Route | Authentication | Request body / parameters | Description |
|---|---|---|---|---|
| `POST` | `/api/auth/signup` | No | `{ name, email, password }` | Create an account |
| `POST` | `/api/auth/login` | No | `{ email, password }` | Authenticate and set cookie |
| `POST` | `/api/auth/logout` | Yes | None | Clear authentication cookie |
| `GET` | `/api/auth/me` | Yes | None | Get current user profile |

Example login request:

```json
{
  "email": "developer@example.com",
  "password": "replace-with-a-strong-password"
}
```

Example login response:

```json
{
  "user": {
    "id": "mongodb-object-id",
    "name": "Developer",
    "email": "developer@example.com",
    "createdAt": "2026-01-01T00:00:00.000Z"
  },
  "token": "jwt-is-also-set-in-an-http-only-cookie"
}
```

### Bots

| Method | Route | Authentication | Request body / parameters | Description |
|---|---|---|---|---|
| `GET` | `/api/bots` | Yes | None | List current user's bots |
| `POST` | `/api/bots` | Yes | `{ name, description, avatar, instructions, enabledTools }` | Create a bot |
| `GET` | `/api/bots/:id` | Yes | `id` path parameter | Get a bot |
| `DELETE` | `/api/bots/:id` | Yes | `id` path parameter | Delete bot and chat sessions |

Example bot capabilities:

```json
{
  "name": "Research Bot",
  "description": "Finds and summarizes current sources.",
  "avatar": "/character_1.png",
  "instructions": "Use web search, cite sources, and generate concise reports.",
  "enabledTools": {
    "webSearch": true,
    "browserAutomation": true,
    "apiRequests": false,
    "reportGeneration": true,
    "imageGeneration": false
  }
}
```

### Chat

| Method | Route | Authentication | Request body / parameters | Description |
|---|---|---|---|---|
| `GET` | `/api/chat/:botId` | Yes | `botId` path parameter | Get or create latest chat session |
| `POST` | `/api/chat/:botId/messages` | Yes | `{ message }` | Send a message and receive an assistant reply |
| `DELETE` | `/api/chat/:botId` | Yes | `botId` path parameter | Clear chat sessions and chat-generated files |

Example chat response:

```json
{
  "reply": {
    "role": "assistant",
    "content": "Here is the research summary.",
    "toolCalls": [
      {
        "toolName": "web_search",
        "summary": "Searching the web"
      }
    ],
    "generatedFiles": []
  },
  "session": {
    "messages": []
  }
}
```

### Tasks

| Method | Route | Authentication | Request body / parameters | Description |
|---|---|---|---|---|
| `GET` | `/api/tasks/dashboard` | Yes | None | Dashboard statistics and recent activity |
| `GET` | `/api/tasks` | Yes | Optional `status=all\|running\|completed\|failed\|pending\|cancelled` | List up to 100 tasks |
| `POST` | `/api/tasks` | Yes | `{ botId, title?, description }` | Create and start a task |
| `GET` | `/api/tasks/:id` | Yes | `id` path parameter | Get task logs and result |
| `POST` | `/api/tasks/:id/cancel` | Yes | `id` path parameter | Cancel an active task |
| `POST` | `/api/tasks/:id/retry` | Yes | `id` path parameter | Retry a task |
| `DELETE` | `/api/tasks/:id` | Yes | `id` path parameter | Delete task and generated files |

Example create-task request:

```json
{
  "botId": "mongodb-object-id",
  "title": "Compare vector databases",
  "description": "Research the top five open-source vector databases and export a CSV comparison."
}
```

Task creation returns HTTP `201` and starts execution asynchronously.

### Files

| Method | Route | Authentication | Request body / parameters | Description |
|---|---|---|---|---|
| `GET` | `/api/files` | Yes | Optional `format=all\|ts\|csv\|json\|...` | List up to 200 private files |
| `GET` | `/api/files/:id/download` | Yes | `id`; optional `?inline=1` | Download or preview a file |
| `DELETE` | `/api/files/:id` | Yes | `id` path parameter | Delete a file |

## Database Design

MongoDB is accessed through Mongoose. The application stores model records directly in MongoDB rather than using an SQL database.

```mermaid
erDiagram
    USER ||--o{ BOT : owns
    USER ||--o{ TASK : owns
    USER ||--o{ CHAT_SESSION : owns
    USER ||--o{ FILE_RECORD : owns
    BOT ||--o{ TASK : assigned
    BOT ||--o{ CHAT_SESSION : chats_with
    BOT ||--o{ FILE_RECORD : generates
    TASK o|--o{ FILE_RECORD : generates

    USER {
        ObjectId _id PK
        string name
        string email UK
        string passwordHash
        date createdAt
        date updatedAt
    }
    BOT {
        ObjectId _id PK
        ObjectId userId FK
        string name
        string description
        string avatar
        string instructions
        object enabledTools
        date createdAt
        date updatedAt
    }
    TASK {
        ObjectId _id PK
        ObjectId userId FK
        ObjectId botId FK
        string title
        string description
        string status
        array executionLogs
        array browserActivity
        string finalResult
        array generatedFiles
        string error
        date startedAt
        date completedAt
        number durationMs
    }
    CHAT_SESSION {
        ObjectId _id PK
        ObjectId userId FK
        ObjectId botId FK
        array messages
        date createdAt
        date updatedAt
    }
    FILE_RECORD {
        ObjectId _id PK
        ObjectId userId FK
        ObjectId taskId FK
        ObjectId botId FK
        string originalName
        string mimeType
        string format
        number size
        buffer data
    }
```

### Model Relationships

| Model | Key relationships |
|---|---|
| `User` | Owns bots, tasks, chat sessions, and files |
| `Bot` | Belongs to one user; defines instructions and enabled tools |
| `Task` | Belongs to a user and optionally references a bot and generated files |
| `ChatSession` | Belongs to a user and bot; stores up to 100 recent messages |
| `FileRecord` | Belongs to a user; may reference a task and bot; stores file bytes in MongoDB |

`FileRecord.data` is excluded from normal Mongoose queries with `select: false` and is loaded explicitly for downloads.

## Screenshots and Demo

### Live Demo

No live demo URL is currently referenced in the repository.

### Demo Video

No demo video link is currently referenced in the repository.

### Screenshot Placeholders

Add screenshots to `docs/screenshots/` and replace these placeholders:

```text
![GreatBot Dashboard](docs/screenshots/dashboard.png)
![Bot Creation Wizard](docs/screenshots/bot-wizard.png)
![Bot Chat](docs/screenshots/bot-chat.png)
![Task Execution Details](docs/screenshots/task-details.png)
![Generated Files](docs/screenshots/files.png)
```

## Available Scripts

### Frontend: `client/package.json`

| Command | Description |
|---|---|
| `npm run dev` | Start the Vite development server on port `5173` |
| `npm run build` | Create an optimized frontend build in `client/dist/` |
| `npm run preview` | Preview the built frontend locally |

### Backend: `server/package.json`

| Command | Description |
|---|---|
| `npm start` | Start the backend with `node server.js` |
| `npm run server` | Start the backend with Nodemon |
| `npm test` | No test suite is currently configured; the script intentionally exits with an error |

## Future Improvements

The following items are suggestions, not implemented features:

- Add an automated test suite for controllers, services, models, and React components.
- Add API request and response validation with consistent error schemas.
- Implement model/provider selection and bot-level model configuration in the UI.
- Add queue-backed background workers and persistent job management.
- Add real-time task updates through WebSockets or Server-Sent Events.
- Add file upload support; the current file model stores bot-generated files, but the UI does not expose uploads.
- Add password reset, email verification, and session revocation.
- Add role-based access control and organization/team workspaces.
- Add database migrations or seed scripts.
- Add Docker Compose support for MongoDB, frontend, and backend.
- Add deployment configuration for Vercel, Render, Railway, or another hosting platform.
- Add dedicated screenshots and a live demo.
- Add an explicit project-wide license file.

## Contributing

Contributions are welcome.

1. Fork the repository.
2. Create a focused feature or fix branch.

   ```bash
   git checkout -b feature/your-feature-name
   ```

3. Install dependencies in both `client` and `server`.
4. Configure local environment variables without committing secrets.
5. Make focused source changes and add tests for new behavior when applicable.
6. Verify the frontend build:

   ```bash
   cd client
   npm run build
   ```

7. Start and manually verify the backend and frontend locally.
8. Review changes and open a pull request with:
   - A concise problem statement.
   - Implementation details.
   - Testing performed.
   - Screenshots for visible UI changes.

Please keep changes scoped, follow existing JavaScript and React conventions, and do not commit `.env` files, generated secrets, `node_modules`, or build output.

## License

The backend `server/package.json` declares `license: "ISC"`, but the repository does not currently contain a root `LICENSE` file or a project-wide license document. Confirm the intended licensing terms before redistributing or publishing this project.

## Author

- **Repository owner:** [tejasgund111](https://github.com/tejasgund111)
- **Repository:** [tejasgund111/greatbot](https://github.com/tejasgund111/greatbot)

Additional author or contact information is not currently defined in the repository.
