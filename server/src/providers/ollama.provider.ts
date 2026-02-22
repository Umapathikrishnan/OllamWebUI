import fetch from 'node-fetch';
import dotenv from 'dotenv';

dotenv.config();

const OLLAMA_BASE_URL = process.env.OLLAMA_BASE_URL || 'http://localhost:11434';

export interface OllamaMessage {
    role: 'system' | 'user' | 'assistant';
    content: string;
}

export interface OllamaChatOptions {
    model: string;
    messages: OllamaMessage[];
    stream?: boolean;
    options?: {
        temperature?: number;
        top_p?: number;
        num_predict?: number;
        [key: string]: any;
    };
}

export class OllamaProvider {
    async listModels() {
        try {
            const response = await fetch(`${OLLAMA_BASE_URL}/api/tags`);
            if (!response.ok) {
                throw new Error(`Failed to fetch models: ${response.statusText}`);
            }
            const data = await response.json() as any;
            return data.models || [];
        } catch (error) {
            console.error('Ollama listModels error:', error);
            throw error;
        }
    }

    async chat(options: OllamaChatOptions) {
        try {
            const response = await fetch(`${OLLAMA_BASE_URL}/api/chat`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(options),
            });

            if (!response.ok) {
                throw new Error(`Ollama chat error: ${response.statusText}`);
            }

            return response;
        } catch (error) {
            console.error('Ollama chat error:', error);
            throw error;
        }
    }
}

export const ollamaProvider = new OllamaProvider();
