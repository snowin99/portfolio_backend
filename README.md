# Portfolio Backend - AI Chatbot Assistant

A Node.js/Express backend server for an AI-powered portfolio chatbot assistant powered by **Ollama**. This server provides a REST API that leverages locally-run or remote Ollama LLM models to answer questions about Snowwin Gnana's professional background and experience.

## Features

- **AI-Powered Responses** — Uses Ollama LLM models to generate intelligent, context-aware responses
- **CORS Support** — Configured for cross-origin requests from frontend applications
- **Customizable Context** — Easy to update portfolio information and AI instructions
- **Environment Configuration** — Flexible setup for different deployment environments
- **Development Mode** — Hot-reload support with Nodemon for streamlined development

## Tech Stack

- **Express.js** — Web framework
- **Ollama** — Local LLM inference engine
- **CORS** — Cross-Origin Resource Sharing middleware
- **dotenv** — Environment variable management

## Prerequisites

- **Node.js** (v14 or higher)
- **npm** (comes with Node.js)
- **Ollama** (installed and running locally, or accessible at a remote URL)

## Installation

1. Clone this repository:
   ```bash
   git clone https://github.com/snowin99/portfolio_backend.git
   cd portfolio_backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the root directory:
   ```
   PORT=3001
   OLLAMA_URL=http://localhost:11434
   OLLAMA_MODEL=llama3.2
   ```

   - **PORT** — Server port (default: 3001)
   - **OLLAMA_URL** — URL to Ollama service (default: http://localhost:11434)
   - **OLLAMA_MODEL** — Model to use (default: llama3.2)

## Running the Server

### Production Mode
```bash
npm start
```

### Development Mode (with hot-reload)
```bash
npm run dev
```

The server will start on the configured PORT (default: http://localhost:3001).

## Ollama Setup

Before running this server, ensure Ollama is installed and running:

1. Download and install Ollama from [ollama.ai](https://ollama.ai)
2. Start Ollama with your chosen model:
   ```bash
   ollama run llama3.2
   ```
3. Verify Ollama is running at `http://localhost:11434`

## API Endpoints

### POST `/chat`
Sends a message to the AI assistant and receives a response.

**Request:**
```json
{
  "message": "Tell me about Snowwin's experience"
}
```

**Response:**
```json
{
  "response": "Snowwin Gnana is an AI & Automation Engineer with 4+ years of experience..."
}
```

## Configuration

Edit the `PORTFOLIO_CONTEXT` in `server.js` to customize:
- Portfolio information
- Professional background
- Technical skills
- Work experience
- AI assistant behavior and instructions

## Project Structure

```
portfolio_backend/
├── server.js           # Main application file
├── package.json        # Dependencies and scripts
├── .env                # Environment variables (not committed)
├── .gitignore          # Git ignore patterns
└── README.md           # This file
```

## License

This project is part of Snowwin Gnana's portfolio. For more information, visit [GitHub](https://github.com/snowin99).

## Contact

- **Email:** snowwin.gnana@gmail.com
- **GitHub:** https://github.com/snowin99
- **LinkedIn:** https://www.linkedin.com/in/snowwin-gnana-354215233/
