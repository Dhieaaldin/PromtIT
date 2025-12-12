# PromptIT

## Overview

PromptIT is a full-stack web application built with Angular 21 and Express.js that allows users to manage and generate AI-powered ideas using the Ollama service. The application features user authentication, idea management, and integration with local AI models for generating creative prompts.

### Features
- **User Authentication**: Secure login and registration system with JWT tokens
- **Idea Management**: Create, view, and manage ideas with markdown support
- **AI Integration**: Generate ideas using local Ollama models
- **Responsive UI**: Modern Angular-based frontend with standalone components
- **Database**: MySQL backend for persistent data storage

---

## Prerequisites

Before setting up the project, ensure you have the following installed:
- **Node.js** (v18 or higher)
- **npm** (v10.9.2 or higher)
- **MySQL** (v5.7 or higher)
- **Ollama** (for AI model integration)

---

## Project Setup

### 1. Install Root Dependencies

```bash
npm install
```

### 2. Install Server Dependencies

```bash
cd server
npm install
cd ..
```

### 3. Configure Environment Variables

Create a `.env` file in the `server` directory with the following variables:

```env
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=promptit
DB_PORT=3306
JWT_SECRET=your_jwt_secret_key
OLLAMA_API_URL=http://localhost:11434
```

### 4. Create the Database

Run the database creation script:

```bash
cd server
npm run create-db
cd ..
```

---

## Running the Application

### Option 1: Run Both Frontend and Backend Together

Open two separate terminals:

**Terminal 1 - Start the backend server (runs on port 3000):**
```bash
cd server
npm run dev
```

**Terminal 2 - Start the Angular development server (runs on port 4200):**
```bash
npm start
```

Once both servers are running:
- Frontend: Navigate to `http://localhost:4200/`
- Backend API: `http://localhost:3000/api`

### Option 2: Use npm scripts from root

```bash
npm start
```

This starts the Angular development server on `http://localhost:4200/`.

---

## Available Commands

### Frontend Commands
- `npm start` - Start Angular development server
- `npm run build` - Build for production
- `npm run watch` - Watch for changes during development
- `npm test` - Run unit tests

### Backend Commands (from `server` directory)
- `npm run start` - Start the server
- `npm run dev` - Start with auto-reload (nodemon)

---

## Project Structure

```
PromptIT/
├── src/                          # Frontend Angular application
│   ├── app/
│   │   ├── auth/                # Authentication components & services
│   │   ├── ideas/               # Ideas management components
│   │   ├── navbar/              # Navigation component
│   │   └── app.ts               # Root component
│   └── index.html
├── server/                        # Express.js backend
│   ├── src/
│   │   ├── config/              # Database configuration
│   │   ├── models/              # Database models (User, Idea)
│   │   ├── routes/              # API routes (auth, ideas)
│   │   ├── services/            # Business logic (Ollama service)
│   │   └── index.ts             # Server entry point
│   └── package.json
└── README.md
```

---

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### Ideas
- `GET /api/ideas` - Fetch all ideas for the user
- `POST /api/ideas` - Create a new idea
- `DELETE /api/ideas/:id` - Delete an idea

---

## Architecture

- **Frontend**: Angular 21 with standalone components and RxJS
- **Backend**: Express.js with Sequelize ORM
- **Database**: MySQL for data persistence
- **AI**: Ollama integration for local model inference

---

## Troubleshooting

**Port already in use?**
- Change the backend port in `.env` (default: 3000)
- Change the frontend port with `ng serve --port 5200`

**Database connection error?**
- Verify MySQL is running
- Check credentials in `.env`
- Run the database creation script again

**Cannot connect to Ollama?**
- Ensure Ollama is running on `http://localhost:11434`
- Verify the `OLLAMA_API_URL` in `.env` is correct

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
