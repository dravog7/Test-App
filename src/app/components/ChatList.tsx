import { useState } from 'react';
import { motion } from 'motion/react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { mockChats } from '../data/mockData';
import { MessageCircle, Heart, Shuffle, Send } from 'lucide-react';

interface ChatListProps {
  onOpenChat: (chatId: string) => void;
}

export function ChatList({ onOpenChat }: ChatListProps) {
  const [showAnonymousChat, setShowAnonymousChat] = useState(false);
  const [anonymousMessage, setAnonymousMessage] = useState('');
  const [anonymousSent, setAnonymousSent] = useState(false);

  const formatTime = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (hours < 1) return 'Just now';
    if (hours < 24) return `${hours}h ago`;
    if (days === 1) return 'Yesterday';
    return `${days}d ago`;
  };

  const handleSendAnonymous = () => {
    if (anonymousMessage.trim()) {
      setAnonymousSent(true);
      setTimeout(() => {
        setShowAnonymousChat(false);
        setAnonymousMessage('');
        setAnonymousSent(false);
      }, 2000);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-6 pb-24">
      {/* Header */}
      <motion.div 
        className="text-center space-y-2 pt-4"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-2xl">Your Conversations</h1>
        <p className="text-muted-foreground text-sm">Meaningful connections, one message at a time</p>
      </motion.div>

      {/* Anonymous Chat Feature */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
      >
        <Card className="p-5 bg-gradient-to-br from-accent/10 to-secondary/10 border-accent/30 rounded-3xl">
          <div className="flex items-start gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
              <Shuffle className="w-5 h-5 text-accent" />
            </div>
            <div className="flex-1">
              <h3 className="mb-1">Anonymous Connection</h3>
              <p className="text-sm text-muted-foreground">
                Send a thoughtful message to a random match. They'll see it anonymously—if they reply, you'll both be revealed! ✨
              </p>
            </div>
          </div>
          
          {!showAnonymousChat ? (
            <Button 
              onClick={() => setShowAnonymousChat(true)} 
              className="w-full rounded-full"
              variant="outline"
            >
              <Shuffle className="w-4 h-4 mr-2" />
              Try Anonymous Message
            </Button>
          ) : (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="space-y-3"
            >
              {!anonymousSent ? (
                <>
                  <textarea
                    value={anonymousMessage}
                    onChange={(e) => setAnonymousMessage(e.target.value)}
                    placeholder="Write something genuine and interesting... What would you like to know or share?"
                    className="w-full p-3 rounded-xl border border-border bg-card text-sm resize-none focus:outline-none focus:ring-2 focus:ring-accent/50"
                    rows={3}
                  />
                  <div className="flex gap-2">
                    <Button 
                      onClick={handleSendAnonymous}
                      disabled={!anonymousMessage.trim()}
                      className="flex-1 rounded-full"
                    >
                      <Send className="w-4 h-4 mr-2" />
                      Send Anonymously
                    </Button>
                    <Button 
                      onClick={() => {
                        setShowAnonymousChat(false);
                        setAnonymousMessage('');
                      }}
                      variant="outline"
                      className="rounded-full"
                    >
                      Cancel
                    </Button>
                  </div>
                  <p className="text-xs text-muted-foreground text-center">
                    Your message will be sent to a compatible match who's also open to anonymous connections.
                  </p>
                </>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-4"
                >
                  <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-3">
                    <Heart className="w-6 h-6 text-accent" />
                  </div>
                  <h4 className="mb-2">Message Sent! 🎉</h4>
                  <p className="text-sm text-muted-foreground">
                    Your anonymous message has been delivered. If they respond, you'll both be connected!
                  </p>
                </motion.div>
              )}
            </motion.div>
          )}
        </Card>
      </motion.div>

      {/* Encouragement Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
      >
        <Card className="p-5 bg-gradient-to-br from-primary/5 to-secondary/5 border-primary/20 rounded-3xl">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
              <Heart className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-sm">
                Every conversation is a chance to connect authentically. Remember to be yourself—that's who they're here
                to meet. 💬
              </p>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Chat List */}
      <div className="space-y-3">
        {mockChats.length === 0 ? (
          <Card className="p-8 rounded-3xl text-center space-y-3">
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto">
              <MessageCircle className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3>No conversations yet</h3>
            <p className="text-sm text-muted-foreground max-w-sm mx-auto">
              When you send an interest and someone responds, your conversations will appear here. Take your time—the
              right connections are worth the wait.
            </p>
          </Card>
        ) : (
          mockChats.map((chat, index) => (
            <motion.div
              key={chat.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 * index }}
            >
              <Card
                className="p-4 rounded-2xl hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => onOpenChat(chat.id)}
              >
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <img
                      src={chat.matchImage}
                      alt={chat.matchName}
                      className="w-14 h-14 rounded-full object-cover"
                    />
                    {chat.unread > 0 && (
                      <div className="absolute -top-1 -right-1 w-5 h-5 bg-primary rounded-full flex items-center justify-center">
                        <span className="text-xs text-primary-foreground">{chat.unread}</span>
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h4>{chat.matchName}</h4>
                      <span className="text-xs text-muted-foreground">{formatTime(chat.lastMessageTime)}</span>
                    </div>
                    <p className="text-sm text-muted-foreground truncate">{chat.lastMessage}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))
        )}
      </div>

      {/* Tips Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Card className="p-5 bg-secondary/10 border-secondary/30 rounded-2xl">
          <h4 className="mb-2">💡 Conversation Tips</h4>
          <ul className="space-y-1.5 text-sm text-muted-foreground">
            <li>• Ask open-ended questions to keep the conversation flowing</li>
            <li>• Share your genuine thoughts and feelings</li>
            <li>• It's okay to take breaks—respond when you feel ready</li>
            <li>• Your boundaries matter and should always be respected</li>
          </ul>
        </Card>
      </motion.div>
    </div>
  );
}
