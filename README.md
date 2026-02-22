# Ollama Open UI

A production-ready, open-source Web UI for local LLMs via Ollama. Built with React, TypeScript, and Node.js.

## Features

- 🚀 **Modular Provider System**: Ready for future OpenAI-compatible API expansion.
- 🌊 **Streaming Tokens**: Real-time token-by-token response rendering.
- 📦 **Multi-model Support**: Automatically fetches and allows selection of local Ollama models.
- 💬 **Chat Session Management**: Persistent chat history via localStorage.
- ⚙️ **Advanced Controls**: Edit system prompts, temperature, top_p, and max tokens.
- 📝 **Markdown Excellence**: Full markdown support with code block syntax highlighting and copy-to-clipboard.
- 🌙 **Dark Mode**: Sleek dark UI by default.
- 📱 **Responsive**: Works great on mobile and desktop.

## Architecture

```mermaid
graph LR
    User[User Browser] <--> Client[React Frontend]
    Client <--> Server[Node/Express Backend]
    Server <--> Ollama[Local Ollama API]
```

- **Frontend**: Vite + React + TypeScript + TailwindCSS. Uses Zustand for lightweight global state.
- **Backend**: Node.js + Express + TypeScript. Acts as a secure proxy and manager for Ollama communication.
- **Provider Layer**: Abstracted LLM communication in `server/src/providers`.

## Getting Started

### Prerequisites

- [Ollama](https://ollama.com/) installed and running locally.
- [Node.js](https://nodejs.org/) (v18+ recommended).

### Setup

1. **Clone the repository**:
   ```bash
   git clone https://github.com/your-username/ollama-open-ui.git
   cd ollama-open-ui
   ```

2. **Backend Setup**:
   ```bash
   cd server
   npm install
   cp .env.example .env
   # Start in dev mode
   npm run dev
   ```

3. **Frontend Setup**:
   ```bash
   cd ../client
   npm install
   # Start in dev mode
   npm run dev
   ```

4. **Open in browser**:
   Navigate to `http://localhost:3000`.

## Contribution Guide

We welcome contributions! Please follow these steps:
1. Fork the repo.
2. Create a feature branch (`git checkout -b feature/amazing-feature`).
3. Commit your changes (`git commit -m 'Add amazing feature'`).
4. Push to the branch (`git push origin feature/amazing-feature`).
5. Open a Pull Request.

## Future Roadmap

- [ ] Multi-user authentication support.
- [ ] OpenAI and Anthropic provider implementation.
- [ ] RAG (Retrieval-Augmented Generation) with local vector DB.
- [ ] Image generation support (Stable Diffusion integration).
- [ ] Export chats as PDF/JSON.

## License

MIT
