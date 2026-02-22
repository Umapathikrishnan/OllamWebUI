import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { ChatArea } from './components/ChatArea';
import { SettingsPanel } from './components/SettingsPanel';
import { useChatStore } from './store/useChatStore';
import { List } from 'lucide-react';

const App: React.FC = () => {
    const [isSettingsOpen, setIsSettingsOpen] = useState(false);
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const { currentSessionId, sessions, setCurrentSession } = useChatStore();

    // Handle dark mode
    useEffect(() => {
        document.documentElement.classList.add('dark');
    }, []);

    // Ensure a session is selected if available
    useEffect(() => {
        if (!currentSessionId && sessions.length > 0) {
            setCurrentSession(sessions[0].id);
        }
    }, [sessions, currentSessionId, setCurrentSession]);

    return (
        <div className="flex h-screen bg-background text-foreground overflow-hidden">
            {isSidebarOpen && <Sidebar onOpenSettings={() => setIsSettingsOpen(true)} onClose={() => setIsSidebarOpen(false)} />}
            <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
                {!isSidebarOpen && (
                    <button
                        onClick={() => setIsSidebarOpen(true)}
                        className="absolute top-4 left-4 z-10 p-2 bg-background border rounded-md shadow-sm hover:bg-accent transition-colors"
                    >
                        <List size={20} />
                    </button>
                )}
                <ChatArea />
            </main>
            <SettingsPanel isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />
        </div>
    );
};

export default App;
