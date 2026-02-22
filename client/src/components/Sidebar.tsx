import React, { useState, useEffect } from 'react';
import { useChatStore } from '../store/useChatStore';
import { MessageSquare, Plus, Trash2, Settings, List, X } from 'lucide-react';
import { OllamaModel } from '../types/chat';

export const Sidebar: React.FC<{ onOpenSettings: () => void, onClose: () => void }> = ({ onOpenSettings, onClose }) => {
    const { sessions, currentSessionId, addSession, removeSession, setCurrentSession, currentModel, setCurrentModel } = useChatStore();
    const [models, setModels] = useState<OllamaModel[]>([]);

    useEffect(() => {
        fetch('/api/models')
            .then(res => res.json())
            .then(data => {
                setModels(data);
                const modelNames = data.map((m: any) => m.name);
                if (data.length > 0 && (!currentModel || !modelNames.includes(currentModel))) {
                    setCurrentModel(data[0].name);
                }
            })
            .catch(err => console.error('Failed to fetch models', err));
    }, []);

    return (
        <div className="w-64 h-full bg-card border-r flex flex-col absolute md:relative z-20 shadow-xl md:shadow-none transition-all">
            <div className="p-4 flex flex-col gap-4">
                <div className="flex items-center justify-between">
                    <h1 className="font-bold text-lg">Ollama UI</h1>
                    <button onClick={onClose} className="p-1 hover:bg-accent rounded-md">
                        <X size={18} />
                    </button>
                </div>
                <button
                    onClick={() => addSession(currentModel)}
                    className="flex items-center gap-2 w-full p-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
                >
                    <Plus size={18} />
                    New Chat
                </button>

                <div className="flex flex-col gap-1">
                    <label className="text-xs font-medium text-muted-foreground uppercase">Model</label>
                    <select
                        value={currentModel}
                        onChange={(e) => setCurrentModel(e.target.value)}
                        className="w-full p-2 rounded-md border bg-background text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                    >
                        {models.length > 0 ? (
                            models.map(m => (
                                <option key={m.digest} value={m.name}>{m.name}</option>
                            ))
                        ) : (
                            <option disabled>Loading models...</option>
                        )}
                    </select>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto p-2">
                <div className="text-xs font-medium text-muted-foreground uppercase px-2 mb-2">History</div>
                {sessions.map(session => (
                    <div
                        key={session.id}
                        onClick={() => setCurrentSession(session.id)}
                        className={`group flex items-center gap-2 p-2 rounded-md cursor-pointer mb-1 transition-colors ${currentSessionId === session.id ? 'bg-accent' : 'hover:bg-accent/50'
                            }`}
                    >
                        <MessageSquare size={16} className="shrink-0" />
                        <span className="text-sm truncate flex-1">{session.title}</span>
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                removeSession(session.id);
                            }}
                            className="opacity-0 group-hover:opacity-100 hover:text-destructive transition-all"
                        >
                            <Trash2 size={14} />
                        </button>
                    </div>
                ))}
            </div>

            <div className="p-4 border-t">
                <button
                    onClick={onOpenSettings}
                    className="flex items-center gap-2 w-full p-2 hover:bg-accent rounded-md transition-colors text-sm"
                >
                    <Settings size={18} />
                    Settings
                </button>
            </div>
        </div>
    );
};
