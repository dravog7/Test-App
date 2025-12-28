import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Heart, User, UserPlus } from 'lucide-react';

interface LoginProps {
  onUserLogin: () => void;
  onParentLogin: () => void;
}

export function Login({ onUserLogin, onParentLogin }: LoginProps) {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-primary/5 via-background to-accent/5">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md space-y-8"
      >
        {/* Logo and Welcome */}
        <div className="text-center space-y-4">
          <div className="flex justify-center mb-6">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg">
              <Heart className="w-12 h-12 text-white" fill="white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Kitti Poyi
          </h1>
          <p className="text-muted-foreground text-lg">
            Where meaningful connections begin
          </p>
        </div>

        {/* Login Options */}
        <div className="space-y-4">
          <Card className="p-6 rounded-3xl border-2 hover:border-primary/50 transition-all duration-300 cursor-pointer group">
            <button
              onClick={onUserLogin}
              className="w-full text-left space-y-3"
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <User className="w-7 h-7 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold">User Login</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    Continue your journey to meaningful connections
                  </p>
                </div>
              </div>
            </button>
          </Card>

          <Card className="p-6 rounded-3xl border-2 hover:border-accent/50 transition-all duration-300 cursor-pointer group">
            <button
              onClick={onParentLogin}
              className="w-full text-left space-y-3"
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                  <UserPlus className="w-7 h-7 text-accent" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold">Parent Login</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    Support your child in finding the right match
                  </p>
                </div>
              </div>
            </button>
          </Card>
        </div>

        {/* Info Card */}
        <Card className="p-5 bg-gradient-to-br from-primary/5 to-secondary/5 border-primary/20 rounded-3xl">
          <div className="text-center space-y-2">
            <p className="text-sm text-muted-foreground">
              🌟 A safe, supportive space for authentic connections
            </p>
            <p className="text-xs text-muted-foreground">
              Your emotional well-being is our priority
            </p>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
