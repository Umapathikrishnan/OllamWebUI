import React from 'react';
import { useChatStore } from '../store/useChatStore';
import { X } from 'lucide-react';

export const SettingsPanel: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
    const { settings, updateSettings } = useChatStore();

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-card border w-full max-w-lg rounded-xl shadow-lg flex flex-col overflow-hidden max-h-[90vh]">
                <div className="p-4 border-b flex items-center justify-between">
                    <h2 className="text-lg font-semibold">Settings</h2>
                    <button onClick={onClose} className="p-1 hover:bg-accent rounded-md transition-colors">
                        <X size={20} />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                    <div className="space-y-2">
                        <label className="text-sm font-medium">System Prompt</label>
                        <textarea
                            value={settings.systemPrompt}
                            onChange={(e) => updateSettings({ systemPrompt: e.target.value })}
                            className="w-full p-2 rounded-md border bg-background text-sm min-h-[100px] resize-none"
                            placeholder="Instructions for the AI..."
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium flex justify-between">
                                Temperature
                                <span className="text-muted-foreground font-mono">{settings.temperature.toFixed(1)}</span>
                            </label>
                            <input
                                type="range"
                                min="0"
                                max="1"
                                step="0.1"
                                value={settings.temperature}
                                onChange={(e) => updateSettings({ temperature: parseFloat(e.target.value) })}
                                className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium flex justify-between">
                                Top P
                                <span className="text-muted-foreground font-mono">{settings.top_p.toFixed(2)}</span>
                            </label>
                            <input
                                type="range"
                                min="0"
                                max="1"
                                step="0.01"
                                value={settings.top_p}
                                onChange={(e) => updateSettings({ top_p: parseFloat(e.target.value) })}
                                className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium flex justify-between">
                            Max Tokens
                            <span className="text-muted-foreground font-mono">{settings.maxTokens}</span>
                        </label>
                        <input
                            type="number"
                            value={settings.maxTokens}
                            onChange={(e) => updateSettings({ maxTokens: parseInt(e.target.value) || 2048 })}
                            className="w-full p-2 rounded-md border bg-background text-sm"
                            placeholder="2048"
                        />
                    </div>
                </div>

                <div className="p-4 border-t flex justify-end">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
                    >
                        Done
                    </button>
                </div>
            </div>
        </div>
    );
};
