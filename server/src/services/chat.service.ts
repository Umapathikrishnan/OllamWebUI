import { ollamaProvider, OllamaChatOptions } from '../providers/ollama.provider.js';

export class ChatService {
    async getModels() {
        return await ollamaProvider.listModels();
    }

    async startChat(options: OllamaChatOptions) {
        return await ollamaProvider.chat(options);
    }
}

export const chatService = new ChatService();
