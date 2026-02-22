import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { ChatSession, ChatSettings, Message } from '../types/chat';

interface ChatState {
    sessions: ChatSession[];
    currentSessionId: string | null;
    currentModel: string;
    settings: ChatSettings;

    // Actions
    addSession: (modelId: string) => string;
    removeSession: (id: string) => void;
    setCurrentSession: (id: string | null) => void;
    setCurrentModel: (model: string) => void;
    updateSettings: (settings: Partial<ChatSettings>) => void;
    addMessage: (sessionId: string, message: Omit<Message, 'timestamp' | 'id'>) => void;
    updateLastMessage: (sessionId: string, content: string) => void;
}

export const useChatStore = create<ChatState>()(
    persist(
        (set) => ({
            sessions: [],
            currentSessionId: null,
            currentModel: '',
            settings: {
                systemPrompt: 'You are a helpful, creative, clever, and very friendly assistant.',
                temperature: 0.7,
                top_p: 0.9,
                maxTokens: 2048,
            },

            addSession: (modelId) => {
                const id = crypto.randomUUID();
                const newSession: ChatSession = {
                    id,
                    title: 'New Chat',
                    messages: [],
                    modelId,
                    createdAt: Date.now(),
                    updatedAt: Date.now(),
                };
                set((state) => ({
                    sessions: [newSession, ...state.sessions],
                    currentSessionId: id,
                }));
                return id;
            },

            removeSession: (id) => {
                set((state) => ({
                    sessions: state.sessions.filter((s) => s.id !== id),
                    currentSessionId: state.currentSessionId === id ? (state.sessions.length > 1 ? state.sessions.find(s => s.id !== id)?.id : null) : state.currentSessionId
                }));
            },

            setCurrentSession: (id) => set({ currentSessionId: id }),

            setCurrentModel: (currentModel) => set({ currentModel }),

            updateSettings: (newSettings) =>
                set((state) => ({ settings: { ...state.settings, ...newSettings } })),

            addMessage: (sessionId, message) => {
                set((state) => ({
                    sessions: state.sessions.map((s) => {
                        if (s.id === sessionId) {
                            const updatedMessages = [
                                ...s.messages,
                                { ...message, id: crypto.randomUUID(), timestamp: Date.now() },
                            ];
                            // Update title if it's the first message
                            let title = s.title;
                            if (s.messages.length === 0 && message.role === 'user') {
                                title = message.content.slice(0, 30) + (message.content.length > 30 ? '...' : '');
                            }
                            return { ...s, messages: updatedMessages, title, updatedAt: Date.now() };
                        }
                        return s;
                    }),
                }));
            },

            updateLastMessage: (sessionId, content) => {
                set((state) => ({
                    sessions: state.sessions.map((s) => {
                        if (s.id === sessionId) {
                            const messages = [...s.messages];
                            if (messages.length > 0) {
                                messages[messages.length - 1] = {
                                    ...messages[messages.length - 1],
                                    content: messages[messages.length - 1].content + content,
                                };
                            }
                            return { ...s, messages, updatedAt: Date.now() };
                        }
                        return s;
                    }),
                }));
            },
        }),
        {
            name: 'ollama-chat-storage',
        }
    )
);
