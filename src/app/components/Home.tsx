import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { 
  affirmations, 
  moods, 
  mockBadges, 
  mockProfiles, 
  dailyQuestions,
  mockMatchSuggestions 
} from '../data/mockData';
import { Heart, Award, TrendingUp, Sparkles, MapPin, Briefcase, ArrowRight, Users, Info } from 'lucide-react';

export function Home() {
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [moodCheckedIn, setMoodCheckedIn] = useState(false);
  const [dailyQuestionAnswer, setDailyQuestionAnswer] = useState<string | null>(null);
  const todayAffirmation = affirmations[Math.floor(Math.random() * affirmations.length)];
  const recentBadges = mockBadges.slice(0, 2);
  const todayQuestion = dailyQuestions[0];
  
  // Get 3 daily recommendations
  const dailyRecommendations = mockProfiles.slice(0, 3);

  const handleMoodSubmit = () => {
    setMoodCheckedIn(true);
  };

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-6 pb-24">
      {/* Header */}
      <motion.div 
        className="text-center space-y-2 pt-4"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-2xl">Welcome back! ✨</h1>
        <p className="text-muted-foreground text-sm">How are you feeling today?</p>
      </motion.div>

      {/* Daily Question */}
      {!dailyQuestionAnswer && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <Card className="p-6 rounded-3xl border-accent/30 bg-gradient-to-br from-accent/5 to-accent/10">
            <div className="flex items-start gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-5 h-5 text-accent" />
              </div>
              <div className="flex-1">
                <h3 className="mb-1">Today's Question</h3>
                <p className="text-xs text-muted-foreground">Help us understand you better</p>
              </div>
            </div>
            <div className="space-y-3">
              <h4 className="font-medium">{todayQuestion.question}</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">{todayQuestion.scenario}</p>
              <div className="space-y-2 pt-2">
                {todayQuestion.options.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => setDailyQuestionAnswer(option.value)}
                    className="w-full p-3 text-sm text-left rounded-xl border-2 border-border bg-card hover:border-accent/50 hover:bg-accent/5 transition-all"
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>
          </Card>
        </motion.div>
      )}

      {/* Mood Logger */}
      <AnimatePresence>
        {!moodCheckedIn && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95, height: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Card className="p-6 rounded-3xl border-primary/20">
              <h3 className="mb-4 text-center">Check in with yourself</h3>
              <div className="grid grid-cols-3 gap-3">
                {moods.map((mood) => (
                  <motion.button
                    key={mood.id}
                    onClick={() => setSelectedMood(mood.id)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-2 ${
                      selectedMood === mood.id
                        ? 'border-primary bg-primary/10'
                        : 'border-border bg-card hover:border-primary/30'
                    }`}
                    style={{
                      backgroundColor: selectedMood === mood.id ? `${mood.color}20` : undefined,
                    }}
                  >
                    <span className="text-2xl">{mood.emoji}</span>
                    <span className="text-xs text-center">{mood.label}</span>
                  </motion.button>
                ))}
              </div>
              {selectedMood && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 space-y-3"
                >
                  <p className="text-sm text-center text-muted-foreground bg-muted/50 p-3 rounded-xl">
                    Your mood helps us show you matches who might resonate with your current energy. Remember, it's okay to feel
                    whatever you're feeling.
                  </p>
                  <Button onClick={handleMoodSubmit} className="w-full rounded-full">
                    Submit Check-in
                  </Button>
                </motion.div>
              )}
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Match Preference Suggestions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
      >
        <Card className="p-6 rounded-3xl border-primary/20 bg-gradient-to-br from-primary/5 to-primary/10">
          <div className="flex items-center gap-2 mb-4">
            <Users className="w-5 h-5 text-primary" />
            <h3>Expand Your Possibilities</h3>
          </div>
          <div className="space-y-3">
            {mockMatchSuggestions.map((suggestion) => (
              <motion.div
                key={suggestion.id}
                whileHover={{ scale: 1.02 }}
                className="p-4 bg-card rounded-xl border border-border"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-medium text-sm">{suggestion.title}</h4>
                      <Badge variant="secondary" className="text-xs rounded-full">
                        +{suggestion.potentialIncrease}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground mb-2">{suggestion.description}</p>
                    <Button variant="ghost" size="sm" className="text-xs h-7 rounded-full px-3">
                      {suggestion.action} <ArrowRight className="w-3 h-3 ml-1" />
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </Card>
      </motion.div>

      {/* Daily Recommendations */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.3 }}
      >
        <Card className="p-6 rounded-3xl border-secondary/30">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-secondary" />
              <h3>Today's Recommendations</h3>
            </div>
            <Badge variant="outline" className="rounded-full text-xs">3 new</Badge>
          </div>
          <div className="space-y-3">
            {dailyRecommendations.map((profile, index) => (
              <motion.div
                key={profile.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.1 * index }}
                whileHover={{ scale: 1.02 }}
                className="flex items-start gap-4 p-4 bg-card rounded-2xl border border-border hover:border-secondary/50 transition-all cursor-pointer"
              >
                <img
                  src={profile.imageUrl}
                  alt={profile.name}
                  className="w-16 h-16 rounded-2xl object-cover"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-medium">{profile.name}, {profile.age}</h4>
                    <Badge variant="secondary" className="text-xs rounded-full">
                      {profile.compatibility}% match
                    </Badge>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground mb-2">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" /> {profile.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Briefcase className="w-3 h-3" /> {profile.occupation}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground line-clamp-2">{profile.bio}</p>
                </div>
              </motion.div>
            ))}
          </div>
          <Button variant="outline" className="w-full mt-4 rounded-full">
            View All Matches
          </Button>
        </Card>
      </motion.div>

      {/* Daily Affirmation */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.4 }}
      >
        <Card className="p-6 rounded-3xl bg-gradient-to-br from-secondary/10 to-accent/10 border-secondary/30">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <Heart className="w-6 h-6 text-primary" />
            </div>
            <div className="flex-1">
              <h3 className="mb-2">Today's Reminder</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{todayAffirmation}</p>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Stats Overview */}
      <motion.div 
        className="grid grid-cols-2 gap-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.5 }}
      >
        <Card className="p-5 rounded-2xl text-center">
          <div className="text-3xl mb-1">12</div>
          <p className="text-sm text-muted-foreground">Active matches</p>
        </Card>
        <Card className="p-5 rounded-2xl text-center">
          <div className="text-3xl mb-1">3</div>
          <p className="text-sm text-muted-foreground">New interests</p>
        </Card>
      </motion.div>

      {/* Recent Badges */}
      {recentBadges.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.6 }}
        >
          <Card className="p-6 rounded-3xl border-accent/30">
            <div className="flex items-center gap-2 mb-4">
              <Award className="w-5 h-5 text-accent" />
              <h3>Recent Achievements</h3>
            </div>
            <div className="space-y-3">
              {recentBadges.map((badge, index) => (
                <motion.div
                  key={badge.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 * index }}
                  className="flex items-center gap-3 p-3 bg-accent/5 rounded-xl"
                >
                  <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                    <Award className="w-5 h-5 text-accent" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p>{badge.name}</p>
                      <Badge variant="secondary" className="text-xs rounded-full">New</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{badge.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.div>
      )}

      {/* Support Message */}
      <motion.div 
        className="text-center py-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.7 }}
      >
        <p className="text-sm text-muted-foreground">
          Remember: This is your journey, at your pace. 🌟
        </p>
      </motion.div>
    </div>
  );
}
