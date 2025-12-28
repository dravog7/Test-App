import { useState } from 'react';
import { motion } from 'motion/react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  mockInsights, 
  mockFeedback, 
  mockBadges, 
  mockInterestStats, 
  mockMoodInsights 
} from '../data/mockData';
import { 
  Heart, 
  MessageSquare, 
  Sparkles, 
  TrendingUp, 
  Award, 
  ThumbsUp, 
  MessageCircle,
  ArrowUp,
  ArrowDown,
  Smile
} from 'lucide-react';

const iconMap: Record<string, any> = {
  Heart,
  MessageSquare,
  Sparkles,
  TrendingUp,
  Award,
};

export function DataInsights() {
  return (
    <div className="max-w-2xl mx-auto p-6 space-y-6 pb-24">
      {/* Header */}
      <motion.div 
        className="text-center space-y-2 pt-4"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-2xl">Your Insights</h1>
        <p className="text-muted-foreground text-sm">Understanding your journey and growth</p>
      </motion.div>

      {/* Reassurance */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
      >
        <Card className="p-5 bg-gradient-to-br from-primary/5 to-secondary/5 border-primary/20 rounded-3xl">
          <p className="text-sm text-center">
            💡 These insights are here to support your growth, not judge your progress. Every journey is unique.
          </p>
        </Card>
      </motion.div>

      <Tabs defaultValue="interests" className="w-full">
        <TabsList className="grid w-full grid-cols-4 rounded-full bg-muted p-1">
          <TabsTrigger value="interests" className="rounded-full text-xs">
            Activity
          </TabsTrigger>
          <TabsTrigger value="insights" className="rounded-full text-xs">
            Insights
          </TabsTrigger>
          <TabsTrigger value="badges" className="rounded-full text-xs">
            Badges
          </TabsTrigger>
          <TabsTrigger value="feedback" className="rounded-full text-xs">
            Feedback
          </TabsTrigger>
        </TabsList>

        {/* Interests & Mood Tab */}
        <TabsContent value="interests" className="space-y-4 mt-6">
          {/* Interest Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="mb-4">Your Activity</h3>
            
            {/* Overview Cards */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <Card className="p-5 rounded-2xl bg-primary/5 border-primary/30">
                <div className="flex items-center gap-2 mb-2">
                  <ArrowUp className="w-4 h-4 text-primary" />
                  <p className="text-sm text-muted-foreground">Sent</p>
                </div>
                <div className="flex items-baseline gap-2">
                  <div className="text-3xl">{mockInterestStats.sent}</div>
                  <Badge variant="secondary" className="text-xs rounded-full">
                    +{mockInterestStats.sentThisWeek} this week
                  </Badge>
                </div>
              </Card>
              
              <Card className="p-5 rounded-2xl bg-accent/5 border-accent/30">
                <div className="flex items-center gap-2 mb-2">
                  <ArrowDown className="w-4 h-4 text-accent" />
                  <p className="text-sm text-muted-foreground">Received</p>
                </div>
                <div className="flex items-baseline gap-2">
                  <div className="text-3xl">{mockInterestStats.received}</div>
                  <Badge variant="secondary" className="text-xs rounded-full">
                    +{mockInterestStats.receivedThisWeek} this week
                  </Badge>
                </div>
              </Card>
            </div>

            <Card className="p-5 rounded-2xl bg-gradient-to-br from-secondary/10 to-accent/10 border-secondary/30">
              <div className="flex items-center justify-between mb-4">
                <h4>Match Success</h4>
                <Badge className="rounded-full">{mockInterestStats.accepted} matches</Badge>
              </div>
              <p className="text-sm text-muted-foreground">
                {mockInterestStats.accepted} of your sent interests have been accepted! That's a {Math.round((mockInterestStats.accepted / mockInterestStats.sent) * 100)}% success rate, which shows you're making thoughtful connections.
              </p>
            </Card>
          </motion.div>

          {/* Mood Insights */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="flex items-center gap-2 mb-4 mt-6">
              <Smile className="w-5 h-5 text-primary" />
              <h3>Mood Insights</h3>
            </div>
            <div className="space-y-3">
              {mockMoodInsights.map((moodInsight, index) => (
                <motion.div
                  key={moodInsight.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * index }}
                >
                  <Card className="p-4 rounded-2xl bg-card border">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">
                          {mockMoodInsights.find(m => m.mood === moodInsight.mood) && 
                            (['🌟', '🕊️', '🌙'][index] || '💫')}
                        </span>
                        <h4 className="capitalize">{moodInsight.mood}</h4>
                      </div>
                      <Badge variant="secondary" className="text-xs rounded-full">
                        {moodInsight.count}x
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {moodInsight.insight}
                    </p>
                    <p className="text-xs text-muted-foreground mt-2">
                      Last logged {Math.floor((Date.now() - moodInsight.lastLogged.getTime()) / (1000 * 60 * 60 * 24))} days ago
                    </p>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </TabsContent>

        {/* AI Insights Tab */}
        <TabsContent value="insights" className="space-y-4 mt-6">
          <div>
            <h3 className="mb-4">AI-Powered Compatibility Insights</h3>
            <div className="space-y-3">
              {mockInsights.map((insight, index) => {
                const Icon = iconMap[insight.icon] || Sparkles;
                const colors = {
                  compatibility: 'bg-primary/10 text-primary border-primary/30',
                  pattern: 'bg-secondary/10 text-secondary-foreground border-secondary/30',
                  strength: 'bg-accent/10 text-accent-foreground border-accent/30',
                  suggestion: 'bg-chart-5/10 text-foreground border-chart-5/30',
                };

                return (
                  <motion.div
                    key={insight.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * index }}
                  >
                    <Card
                      className={`p-5 rounded-2xl border ${colors[insight.type]}`}
                    >
                      <div className="flex gap-4">
                        <div
                          className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${
                            insight.type === 'compatibility' ? 'bg-primary/20' :
                            insight.type === 'pattern' ? 'bg-secondary/20' :
                            insight.type === 'strength' ? 'bg-accent/20' :
                            'bg-chart-5/20'
                          }`}
                        >
                          <Icon className="w-6 h-6" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h4>{insight.title}</h4>
                            <Badge variant="outline" className="text-xs rounded-full">
                              {insight.type}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground leading-relaxed">
                            {insight.description}
                          </p>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </div>

          <Card className="p-5 bg-muted/50 rounded-2xl">
            <p className="text-sm text-muted-foreground text-center">
              These insights are generated based on your interactions and preferences. They update regularly to reflect
              your evolving journey.
            </p>
          </Card>
        </TabsContent>

        {/* Badges Tab */}
        <TabsContent value="badges" className="space-y-4 mt-6">
          <div>
            <h3 className="mb-4">Your Achievements</h3>
            <p className="text-sm text-muted-foreground mb-6">
              Celebrating your courage and authenticity in making connections
            </p>
            <div className="grid grid-cols-1 gap-4">
              {mockBadges.map((badge, index) => {
                const Icon = Award;
                const colors = ['bg-primary/10', 'bg-secondary/10', 'bg-accent/10', 'bg-chart-4/10'];
                const colorClass = colors[index % colors.length];

                return (
                  <motion.div
                    key={badge.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.1 * index }}
                  >
                    <Card className={`p-5 rounded-2xl ${colorClass} border-0`}>
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-full bg-white/80 flex items-center justify-center flex-shrink-0">
                          <Icon className="w-7 h-7 text-primary" />
                        </div>
                        <div className="flex-1">
                          <h4 className="mb-1">{badge.name}</h4>
                          <p className="text-sm text-muted-foreground mb-2">{badge.description}</p>
                          <p className="text-xs text-muted-foreground">
                            Earned {badge.earnedDate.toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </div>

          <Card className="p-5 bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20 rounded-2xl">
            <div className="text-center">
              <Award className="w-8 h-8 text-primary mx-auto mb-2" />
              <p className="text-sm">
                Each badge represents a meaningful step in your journey. You're doing wonderfully! 🌟
              </p>
            </div>
          </Card>
        </TabsContent>

        {/* Anonymous Feedback Tab */}
        <TabsContent value="feedback" className="space-y-4 mt-6">
          <div>
            <h3 className="mb-2">Anonymous Feedback</h3>
            <p className="text-sm text-muted-foreground mb-6">
              Constructive insights from past connections to help you grow
            </p>

            {/* Appreciated */}
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-3">
                <ThumbsUp className="w-5 h-5 text-accent" />
                <h4>What Others Appreciated</h4>
              </div>
              <div className="space-y-3">
                {mockFeedback
                  .filter((f) => f.type === 'appreciated')
                  .map((feedback, index) => (
                    <motion.div
                      key={feedback.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 * index }}
                    >
                      <Card className="p-4 rounded-2xl bg-accent/5 border-accent/30">
                        <p className="text-sm leading-relaxed">{feedback.text}</p>
                        <p className="text-xs text-muted-foreground mt-2">
                          {feedback.date.toLocaleDateString()}
                        </p>
                      </Card>
                    </motion.div>
                  ))}
              </div>
            </div>

            {/* Growth Areas */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <MessageCircle className="w-5 h-5 text-secondary" />
                <h4>Growth Opportunities</h4>
              </div>
              <div className="space-y-3">
                {mockFeedback
                  .filter((f) => f.type === 'didnt-resonate')
                  .map((feedback, index) => (
                    <motion.div
                      key={feedback.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 * index }}
                    >
                      <Card className="p-4 rounded-2xl bg-secondary/5 border-secondary/30">
                        <p className="text-sm leading-relaxed">{feedback.text}</p>
                        <p className="text-xs text-muted-foreground mt-2">
                          {feedback.date.toLocaleDateString()}
                        </p>
                      </Card>
                    </motion.div>
                  ))}
              </div>
            </div>
          </div>

          <Card className="p-5 bg-muted/50 rounded-2xl">
            <p className="text-sm text-muted-foreground text-center">
              💡 Remember: Feedback reflects individual perspectives, not your worth. Use it as a gentle guide for
              growth, not a measure of success.
            </p>
          </Card>

          <Card className="p-5 bg-gradient-to-br from-primary/5 to-secondary/5 border-primary/20 rounded-2xl">
            <p className="text-sm text-center">
              Anonymous feedback is optional and can be disabled in Settings. Your emotional safety always comes
              first. 🌸
            </p>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
