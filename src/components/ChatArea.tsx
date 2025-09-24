import React, { useEffect, useRef } from 'react';
import { MessageBubble } from './MessageBubble';
import { ChatSession } from '../types/chat';
import { Bot, Sparkles } from 'lucide-react';

interface ChatAreaProps {
  session: ChatSession | null;
}

export const ChatArea: React.FC<ChatAreaProps> = ({ session }) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [session?.messages]);

  if (!session) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gray-50">
        <div className="text-center max-w-md mx-auto px-6">
          <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <Bot className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Welcome to AI Chat
          </h2>
          <p className="text-gray-600 mb-6">
            Experience high-performance AI conversations with real-time token streaming. 
            Start a new chat to begin your conversation.
          </p>
          <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
            <Sparkles className="w-4 h-4" />
            <span>Powered by custom Rust AI engine</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto bg-gray-50">
      <div className="max-w-4xl mx-auto px-6 py-8">
        {session.messages.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Bot className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              Ready to chat!
            </h3>
            <p className="text-gray-600">
              Ask me anything and I'll respond with real-time streaming.
            </p>
          </div>
        ) : (
          <div className="space-y-1">
            {session.messages.map((message) => (
              <MessageBubble key={message.id} message={message} />
            ))}
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>
    </div>
  );
};