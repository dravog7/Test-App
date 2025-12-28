import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card } from './ui/card';
import { mockChats } from '../data/mockData';
import { ArrowLeft, Send, Heart } from 'lucide-react';

interface ChatViewProps {
  chatId: string | null;
  onBack: () => void;
}

export function ChatView({ chatId, onBack }: ChatViewProps) {
  const [messageText, setMessageText] = useState('');
  const chat = mockChats.find((c) => c.id === chatId);

  if (!chat) {
    return (
      <div className="max-w-2xl mx-auto p-6 min-h-screen flex items-center justify-center">
        <Card className="p-8 rounded-3xl text-center">
          <h2>Chat not found</h2>
          <Button onClick={onBack} className="mt-4 rounded-full">
            Back to Chats
          </Button>
        </Card>
      </div>
    );
  }

  const handleSend = () => {
    if (messageText.trim()) {
      // In a real app, this would send the message
      setMessageText('');
    }
  };

  const formatMessageTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
  };

  return (
    <div className="flex flex-col h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border px-4 py-3">
        <div className="max-w-2xl mx-auto flex items-center gap-3">
          <Button variant="ghost" size="sm" onClick={onBack} className="rounded-full p-2">
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <img src={chat.matchImage} alt={chat.matchName} className="w-10 h-10 rounded-full object-cover" />
          <div className="flex-1">
            <h3 className="text-base">{chat.matchName}</h3>
            <p className="text-xs text-muted-foreground">Active now</p>
          </div>
        </div>
      </div>

      {/* Reassurance Banner */}
      <div className="bg-gradient-to-r from-secondary/10 to-accent/10 border-b border-secondary/20 px-4 py-3">
        <div className="max-w-2xl mx-auto">
          <p className="text-sm text-center text-muted-foreground">
            💬 Take your time responding. Genuine conversation is worth the wait.
          </p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-6">
        <div className="max-w-2xl mx-auto space-y-4">
          {chat.messages.map((message, index) => {
            const isMe = message.senderId === 'me';
            const showTime = index === 0 || 
              chat.messages[index - 1].timestamp.getTime() - message.timestamp.getTime() > 300000;

            return (
              <div key={message.id} className="space-y-1">
                {showTime && (
                  <p className="text-xs text-center text-muted-foreground">
                    {formatMessageTime(message.timestamp)}
                  </p>
                )}
                <div className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[75%] px-4 py-3 rounded-2xl ${
                      isMe
                        ? 'bg-primary text-primary-foreground rounded-br-sm'
                        : 'bg-card border border-border rounded-bl-sm'
                    }`}
                  >
                    <p className="text-sm leading-relaxed">{message.text}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Input Area */}
      <div className="bg-card border-t border-border px-4 py-4">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center gap-3">
            <Input
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Type your message..."
              className="flex-1 rounded-full border-border"
            />
            <Button
              onClick={handleSend}
              disabled={!messageText.trim()}
              size="lg"
              className="rounded-full w-12 h-12 p-0"
            >
              <Send className="w-5 h-5" />
            </Button>
          </div>
          <p className="text-xs text-center text-muted-foreground mt-3">
            Be kind, be yourself, and communicate openly 💛
          </p>
        </div>
      </div>
    </div>
  );
}