import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { mockProfiles } from '../data/mockData';
import { Heart, X, Info, MapPin, Briefcase, Sparkles, TrendingUp, BookOpen, Ruler } from 'lucide-react';

export function Browse() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showDetails, setShowDetails] = useState(false);

  const currentProfile = mockProfiles[currentIndex];

  const handlePass = () => {
    if (currentIndex < mockProfiles.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setShowDetails(false);
    }
  };

  const handleLike = () => {
    // In a real app, this would send an interest
    if (currentIndex < mockProfiles.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setShowDetails(false);
    }
  };

  if (!currentProfile) {
    return (
      <div className="max-w-2xl mx-auto p-6 min-h-screen flex items-center justify-center">
        <Card className="p-8 rounded-3xl text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
            <Heart className="w-8 h-8 text-primary" />
          </div>
          <h2>You've seen all matches for now</h2>
          <p className="text-muted-foreground text-sm">
            Check back later for new profiles, or adjust your preferences in Settings to see more matches.
          </p>
          <Button className="rounded-full mt-4">Adjust Preferences</Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-6 pb-24">
      {/* Header */}
      <motion.div 
        className="text-center space-y-2 pt-4"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-2xl">Discover Connections</h1>
        <p className="text-muted-foreground text-sm">
          {mockProfiles.length - currentIndex} thoughtfully curated {mockProfiles.length - currentIndex === 1 ? 'match' : 'matches'} for you
        </p>
      </motion.div>

      {/* Reassurance Message */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
      >
        <Card className="p-4 bg-secondary/10 border-secondary/30 rounded-2xl">
          <p className="text-sm text-center text-muted-foreground">
            💡 Take your time. Each profile is here because of shared values and genuine compatibility.
          </p>
        </Card>
      </motion.div>

      {/* Profile Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, scale: 0.95, rotateY: -15 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          exit={{ opacity: 0, scale: 0.95, rotateY: 15 }}
          transition={{ duration: 0.4 }}
        >
          <Card className="overflow-hidden rounded-3xl">
            {/* Profile Image */}
            <div className="relative h-96 bg-muted">
              <img
                src={currentProfile.imageUrl}
                alt={currentProfile.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 right-4 flex flex-col gap-2">
                <Badge className="bg-primary/90 text-primary-foreground rounded-full px-3 py-1">
                  <Sparkles className="w-3 h-3 mr-1 inline" />
                  {currentProfile.compatibility}% Match
                </Badge>
                {currentProfile.responseRate && (
                  <Badge className="bg-accent/90 text-accent-foreground rounded-full px-3 py-1">
                    <TrendingUp className="w-3 h-3 mr-1 inline" />
                    {currentProfile.responseRate}% Response Rate
                  </Badge>
                )}
              </div>
            </div>

            {/* Profile Info */}
            <div className="p-6 space-y-4">
              <div>
                <h2 className="text-2xl">
                  {currentProfile.name}, {currentProfile.age}
                </h2>
                <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground flex-wrap">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {currentProfile.location}
                  </div>
                  <div className="flex items-center gap-1">
                    <Briefcase className="w-4 h-4" />
                    {currentProfile.occupation}
                  </div>
                </div>
              </div>

              <p className="text-sm leading-relaxed">{currentProfile.bio}</p>

              {/* Additional Details */}
              <div className="grid grid-cols-2 gap-3">
                {currentProfile.religion && (
                  <div className="flex items-center gap-2 text-sm">
                    <span className="text-muted-foreground">Religion:</span>
                    <span>{currentProfile.religion}</span>
                  </div>
                )}
                {currentProfile.motherTongue && (
                  <div className="flex items-center gap-2 text-sm">
                    <span className="text-muted-foreground">Mother Tongue:</span>
                    <span>{currentProfile.motherTongue}</span>
                  </div>
                )}
                {currentProfile.education && (
                  <div className="flex items-center gap-2 text-sm col-span-2">
                    <BookOpen className="w-4 h-4 text-muted-foreground" />
                    <span>{currentProfile.education}</span>
                  </div>
                )}
                {currentProfile.height && (
                  <div className="flex items-center gap-2 text-sm">
                    <Ruler className="w-4 h-4 text-muted-foreground" />
                    <span>{currentProfile.height}</span>
                  </div>
                )}
              </div>

              {/* Compatibility Highlights */}
              <div className="space-y-3">
                <div>
                  <p className="text-sm mb-2">Shared Values</p>
                  <div className="flex flex-wrap gap-2">
                    {currentProfile.values.slice(0, 4).map((value) => (
                      <Badge key={value} variant="secondary" className="rounded-full">
                        {value}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-sm mb-2">Common Interests</p>
                  <div className="flex flex-wrap gap-2">
                    {currentProfile.interests.slice(0, 4).map((interest) => (
                      <Badge key={interest} className="rounded-full bg-accent/20 text-accent-foreground border-accent/30">
                        {interest}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              {/* Why This Match */}
              <Card className="p-4 bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20 rounded-2xl">
                <div className="flex gap-3">
                  <Info className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm mb-1">Why this match?</p>
                    <p className="text-sm text-muted-foreground">
                      You both value {currentProfile.values[0].toLowerCase()} and share a passion for{' '}
                      {currentProfile.interests[0].toLowerCase()}. These shared foundations create great potential for
                      meaningful connection.
                    </p>
                  </div>
                </div>
              </Card>

              {/* Response Rate Info */}
              {currentProfile.responseRate && currentProfile.responseRate >= 80 && (
                <Card className="p-3 bg-accent/10 border-accent/30 rounded-xl">
                  <p className="text-sm text-center">
                    <span className="font-medium">Great news!</span> {currentProfile.name} actively responds to interests. Your thoughtful message could start a meaningful conversation.
                  </p>
                </Card>
              )}
            </div>
          </Card>
        </motion.div>
      </AnimatePresence>

      {/* Action Buttons */}
      <motion.div 
        className="flex items-center justify-center gap-4 pb-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
          <Button
            onClick={handlePass}
            variant="outline"
            size="lg"
            className="w-16 h-16 rounded-full p-0 border-2 hover:bg-destructive/5 hover:border-destructive/50"
          >
            <X className="w-6 h-6 text-destructive" />
          </Button>
        </motion.div>
        <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
          <Button
            onClick={handleLike}
            size="lg"
            className="w-16 h-16 rounded-full p-0 bg-primary hover:bg-primary/90"
          >
            <Heart className="w-6 h-6" />
          </Button>
        </motion.div>
      </motion.div>

      {/* Encouragement */}
      <motion.div 
        className="text-center pb-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <p className="text-sm text-muted-foreground">
          Sending an interest shows courage and openness. You're doing great! 💫
        </p>
      </motion.div>
    </div>
  );
}