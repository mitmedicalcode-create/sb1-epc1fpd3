import { useState, useCallback } from 'react';
import { ChatSession, Message } from '../types/chat';

export const useChatSessions = () => {
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null);

  const createSession = useCallback((title?: string) => {
    const newSession: ChatSession = {
      id: Date.now().toString(),
      title: title || 'New Chat',
      messages: [],
      createdAt: new Date(),
      updatedAt: new Date()
    };

    setSessions(prev => [newSession, ...prev]);
    setActiveSessionId(newSession.id);
    return newSession;
  }, []);

  const addMessage = useCallback((sessionId: string, message: Omit<Message, 'id' | 'timestamp'>) => {
    const newMessage: Message = {
      ...message,
      id: Date.now().toString(),
      timestamp: new Date()
    };

    setSessions(prev => prev.map(session => 
      session.id === sessionId 
        ? {
            ...session,
            messages: [...session.messages, newMessage],
            updatedAt: new Date(),
            title: session.messages.length === 0 ? 
              message.content.slice(0, 50) + (message.content.length > 50 ? '...' : '') : 
              session.title
          }
        : session
    ));

    return newMessage;
  }, []);

  const updateStreamingMessage = useCallback((sessionId: string, messageId: string, content: string) => {
    setSessions(prev => prev.map(session => 
      session.id === sessionId 
        ? {
            ...session,
            messages: session.messages.map(msg => 
              msg.id === messageId 
                ? { ...msg, content, isStreaming: true }
                : msg
            ),
            updatedAt: new Date()
          }
        : session
    ));
  }, []);

  const completeStreamingMessage = useCallback((sessionId: string, messageId: string) => {
    setSessions(prev => prev.map(session => 
      session.id === sessionId 
        ? {
            ...session,
            messages: session.messages.map(msg => 
              msg.id === messageId 
                ? { ...msg, isStreaming: false }
                : msg
            )
          }
        : session
    ));
  }, []);

  const deleteSession = useCallback((sessionId: string) => {
    setSessions(prev => prev.filter(session => session.id !== sessionId));
    if (activeSessionId === sessionId) {
      setActiveSessionId(null);
    }
  }, [activeSessionId]);

  const activeSession = sessions.find(session => session.id === activeSessionId);

  return {
    sessions,
    activeSession,
    activeSessionId,
    setActiveSessionId,
    createSession,
    addMessage,
    updateStreamingMessage,
    completeStreamingMessage,
    deleteSession
  };
};