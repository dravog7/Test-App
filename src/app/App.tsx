import { useState } from 'react';
import { Login } from './components/Login';
import { Home } from './components/Home';
import { Onboarding } from './components/Onboarding';
import { Browse } from './components/Browse';
import { ChatList } from './components/ChatList';
import { ChatView } from './components/ChatView';
import { DataInsights } from './components/DataInsights';
import { Settings } from './components/Settings';
import { BottomNav } from './components/BottomNav';

export type View = 'login' | 'onboarding' | 'home' | 'browse' | 'chats' | 'chat-view' | 'insights' | 'settings';

function App() {
  const [currentView, setCurrentView] = useState<View>('login');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isParentMode, setIsParentMode] = useState(false);
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(false);
  const [selectedChatId, setSelectedChatId] = useState<string | null>(null);

  const handleUserLogin = () => {
    setIsLoggedIn(true);
    setIsParentMode(false);
    setCurrentView('onboarding');
  };

  const handleParentLogin = () => {
    setIsLoggedIn(true);
    setIsParentMode(true);
    // For now, parents go to home view - can be enhanced with a separate parent dashboard
    setHasCompletedOnboarding(true);
    setCurrentView('home');
  };

  const handleCompleteOnboarding = () => {
    setHasCompletedOnboarding(true);
    setCurrentView('home');
  };

  const handleOpenChat = (chatId: string) => {
    setSelectedChatId(chatId);
    setCurrentView('chat-view');
  };

  const handleBackToChats = () => {
    setSelectedChatId(null);
    setCurrentView('chats');
  };

  const renderView = () => {
    switch (currentView) {
      case 'login':
        return <Login onUserLogin={handleUserLogin} onParentLogin={handleParentLogin} />;
      case 'onboarding':
        return <Onboarding onComplete={handleCompleteOnboarding} />;
      case 'home':
        return <Home />;
      case 'browse':
        return <Browse />;
      case 'chats':
        return <ChatList onOpenChat={handleOpenChat} />;
      case 'chat-view':
        return <ChatView chatId={selectedChatId} onBack={handleBackToChats} />;
      case 'insights':
        return <DataInsights />;
      case 'settings':
        return <Settings />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      {renderView()}
      {hasCompletedOnboarding && currentView !== 'login' && currentView !== 'onboarding' && currentView !== 'chat-view' && (
        <BottomNav currentView={currentView} onViewChange={setCurrentView} />
      )}
    </div>
  );
}

export default App;
