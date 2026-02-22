import { useRef } from 'react';
import { useChatStore } from '../store/useChatStore';

export const useStreamingChat = () => {
    const { addMessage, updateLastMessage, currentModel, settings } = useChatStore();
    const abortControllerRef = useRef<AbortController | null>(null);

    const sendMessage = async (sessionId: string, content: string) => {
        // Add user message
        addMessage(sessionId, { role: 'user', content });

        // Get messages to send (before adding assistant placeholder)
        const session = useChatStore.getState().sessions.find(s => s.id === sessionId);
        const messagesToSend = session?.messages || [];

        // Create abort controller
        abortControllerRef.current = new AbortController();

        try {
            // Add empty assistant message to be populated
            addMessage(sessionId, { role: 'assistant', content: '' });

            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    model: currentModel,
                    messages: [
                        { role: 'system', content: settings.systemPrompt },
                        ...messagesToSend.map(m => ({ role: m.role, content: m.content }))
                    ],
                    stream: true,
                    options: {
                        temperature: settings.temperature,
                        top_p: settings.top_p,
                        num_predict: settings.maxTokens
                    }
                }),
                signal: abortControllerRef.current.signal,
            });

            if (!response.ok) {
                throw new Error('Failed to send message');
            }

            if (!response.body) {
                throw new Error('No response body');
            }

            const reader = response.body.getReader();
            const decoder = new TextDecoder();
            let partialLine = '';

            while (true) {
                const { done, value } = await reader.read();
                if (done) break;

                const chunk = decoder.decode(value, { stream: true });
                const lines = (partialLine + chunk).split('\n');
                partialLine = lines.pop() || '';

                for (const line of lines) {
                    if (!line.trim()) continue;
                    try {
                        const data = JSON.parse(line);
                        if (data.message?.content) {
                            updateLastMessage(sessionId, data.message.content);
                        }
                        if (data.done) {
                            // Optionally handle completion
                        }
                    } catch (e) {
                        console.error('Error parsing stream chunk:', e, line);
                    }
                }
            }

            // Handle last partial line if any
            if (partialLine.trim()) {
                try {
                    const data = JSON.parse(partialLine);
                    if (data.message?.content) {
                        updateLastMessage(sessionId, data.message.content);
                    }
                } catch (e) {
                    // Ignore or log
                }
            }
        } catch (error: any) {
            if (error.name === 'AbortError') {
                console.log('Fetch aborted');
            } else {
                console.error('Chat error:', error);
                updateLastMessage(sessionId, '\n\n**Error:** ' + error.message);
            }
        } finally {
            abortControllerRef.current = null;
        }
    };

    const stopStream = () => {
        if (abortControllerRef.current) {
            abortControllerRef.current.abort();
        }
    };

    return { sendMessage, stopStream };
};
