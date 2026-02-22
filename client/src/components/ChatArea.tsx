import React, { useState, useRef, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { useChatStore } from '../store/useChatStore';
import { useStreamingChat } from '../hooks/useStreamingChat';
import { Send, User, Bot, Copy, Check } from 'lucide-react';
import { Message } from '../types/chat';

export const ChatArea: React.FC = () => {
    const { sessions, currentSessionId } = useChatStore();
    const { sendMessage } = useStreamingChat();
    const [input, setInput] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const currentSession = sessions.find(s => s.id === currentSessionId);
    const messages = currentSession?.messages || [];

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = async () => {
        if (!input.trim()) return;

        let sessionId = currentSessionId;
        if (!sessionId) {
            const { addSession, currentModel } = useChatStore.getState();
            sessionId = addSession(currentModel);
        }

        const content = input;
        setInput('');
        await sendMessage(sessionId, content);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && e.ctrlKey) {
            handleSend();
        }
    };

    return (
        <div className="flex-1 flex flex-col relative h-full bg-background">
            <div className="flex-1 overflow-y-auto p-4 md:p-8 space-y-6">
                {messages.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-center space-y-4 opacity-50">
                        <Bot size={48} />
                        <h2 className="text-xl font-semibold">How can I help you today?</h2>
                    </div>
                ) : (
                    messages.map((message) => (
                        <div key={message.id} className={`flex gap-4 ${message.role === 'assistant' ? 'bg-muted/30 p-4 rounded-lg' : ''}`}>
                            <div className="shrink-0 pt-1">
                                {message.role === 'user' ? <User size={24} /> : <Bot size={24} />}
                            </div>
                            <div className="flex-1 overflow-hidden">
                                <div className="font-semibold text-xs text-muted-foreground uppercase mb-1">
                                    {message.role === 'user' ? 'You' : 'Assistant'}
                                </div>
                                <div className="prose prose-sm dark:prose-invert max-w-none break-words">
                                    <ReactMarkdown
                                        remarkPlugins={[remarkGfm]}
                                        components={{
                                            code({ node, className, children, ...props }: any) {
                                                const match = /language-(\w+)/.exec(className || '');
                                                return !match ? (
                                                    <code className={className} {...props}>
                                                        {children}
                                                    </code>
                                                ) : (
                                                    <CodeBlock language={match[1]} value={String(children).replace(/\n$/, '')} />
                                                );
                                            }
                                        }}
                                    >
                                        {message.content}
                                    </ReactMarkdown>
                                </div>
                            </div>
                        </div>
                    ))
                )}
                <div ref={messagesEndRef} />
            </div>

            <div className="p-4 border-t">
                <div className="max-w-3xl mx-auto relative">
                    <textarea
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Type a message (Ctrl+Enter to send)..."
                        className="w-full p-3 pr-12 rounded-lg border bg-background focus:outline-none focus:ring-1 focus:ring-primary min-h-[60px] max-h-[200px] resize-none overflow-y-auto"
                        rows={1}
                    />
                    <button
                        onClick={handleSend}
                        disabled={!input.trim()}
                        className="absolute right-3 bottom-3 p-1 rounded-md bg-primary text-primary-foreground disabled:opacity-50 transition-all"
                    >
                        <Send size={18} />
                    </button>
                </div>
            </div>
        </div>
    );
};

const CodeBlock = ({ language, value }: { language: string; value: string }) => {
    const [copied, setCopied] = useState(false);

    const copyToClipboard = () => {
        navigator.clipboard.writeText(value);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="relative group rounded-md overflow-hidden bg-muted/50 my-2 border">
            <div className="flex items-center justify-between px-4 py-1 text-xs font-mono bg-muted text-muted-foreground">
                <span>{language}</span>
                <button onClick={copyToClipboard} className="flex items-center gap-1 hover:text-foreground transition-colors">
                    {copied ? <Check size={12} /> : <Copy size={12} />}
                    {copied ? 'Copied' : 'Copy'}
                </button>
            </div>
            <pre className="p-4 overflow-x-auto text-sm font-mono">
                <code>{value}</code>
            </pre>
        </div>
    );
};
