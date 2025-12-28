import { useState } from 'react';
import { motion } from 'motion/react';
import { Card } from './ui/card';
import { Label } from './ui/label';
import { Switch } from './ui/switch';
import { Button } from './ui/button';
import { Slider } from './ui/slider';
import { Separator } from './ui/separator';
import { Settings as SettingsIcon, Bell, Lock, Heart, MessageSquare, Eye, UserPlus } from 'lucide-react';

export function Settings() {
  const [settings, setSettings] = useState({
    notifications: true,
    emailUpdates: false,
    anonymousFeedback: true,
    showOnlineStatus: true,
    pauseAccount: false,
    parentalAccessEnabled: false,
    requireUserApproval: true,
    ageRange: [23, 35] as [number, number],
    maxDistance: 50,
  });

  const updateSetting = (key: string, value: any) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-6 pb-24">
      {/* Header */}
      <div className="text-center space-y-2 pt-4">
        <h1 className="text-2xl">Settings</h1>
        <p className="text-muted-foreground text-sm">Customize your experience</p>
      </div>

      {/* Preferences Section */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Heart className="w-5 h-5 text-primary" />
          <h3>Match Preferences</h3>
        </div>
        <Card className="p-5 rounded-2xl space-y-6">
          <div>
            <Label className="mb-3 block">
              Age range: {settings.ageRange[0]} - {settings.ageRange[1]}
            </Label>
            <Slider
              value={settings.ageRange}
              onValueChange={(value) => updateSetting('ageRange', value as [number, number])}
              min={18}
              max={60}
              step={1}
            />
            <p className="text-xs text-muted-foreground mt-2">
              Expanding your age range may reveal more compatible matches
            </p>
          </div>

          <Separator />

          <div>
            <Label className="mb-3 block">Maximum distance: {settings.maxDistance} km</Label>
            <Slider
              value={[settings.maxDistance]}
              onValueChange={([value]) => updateSetting('maxDistance', value)}
              min={10}
              max={200}
              step={10}
            />
            <p className="text-xs text-muted-foreground mt-2">
              Consider expanding your radius—meaningful connections can be found nearby
            </p>
          </div>
        </Card>
      </div>

      {/* Notifications Section */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Bell className="w-5 h-5 text-secondary" />
          <h3>Notifications</h3>
        </div>
        <Card className="p-5 rounded-2xl space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <Label htmlFor="notifications">Push Notifications</Label>
              <p className="text-sm text-muted-foreground mt-1">Get notified about new matches and messages</p>
            </div>
            <Switch
              id="notifications"
              checked={settings.notifications}
              onCheckedChange={(checked) => updateSetting('notifications', checked)}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="flex-1">
              <Label htmlFor="email">Email Updates</Label>
              <p className="text-sm text-muted-foreground mt-1">Receive weekly insights and tips</p>
            </div>
            <Switch
              id="email"
              checked={settings.emailUpdates}
              onCheckedChange={(checked) => updateSetting('emailUpdates', checked)}
            />
          </div>
        </Card>
      </div>

      {/* Privacy Section */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Lock className="w-5 h-5 text-accent" />
          <h3>Privacy & Safety</h3>
        </div>
        <Card className="p-5 rounded-2xl space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <Label htmlFor="feedback">Anonymous Feedback</Label>
              <p className="text-sm text-muted-foreground mt-1">
                Receive constructive feedback from past connections
              </p>
            </div>
            <Switch
              id="feedback"
              checked={settings.anonymousFeedback}
              onCheckedChange={(checked) => updateSetting('anonymousFeedback', checked)}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="flex-1">
              <Label htmlFor="online">Show Online Status</Label>
              <p className="text-sm text-muted-foreground mt-1">Let matches see when you're active</p>
            </div>
            <Switch
              id="online"
              checked={settings.showOnlineStatus}
              onCheckedChange={(checked) => updateSetting('showOnlineStatus', checked)}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="flex-1">
              <Label htmlFor="pause">Pause Account</Label>
              <p className="text-sm text-muted-foreground mt-1">
                Take a break without losing your connections
              </p>
            </div>
            <Switch
              id="pause"
              checked={settings.pauseAccount}
              onCheckedChange={(checked) => updateSetting('pauseAccount', checked)}
            />
          </div>
        </Card>
      </div>

      {/* Parental Access Section */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <UserPlus className="w-5 h-5 text-chart-2" />
          <h3>Parental Access</h3>
        </div>
        <Card className="p-5 rounded-2xl space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <Label htmlFor="parentalAccess">Enable Parental Access</Label>
              <p className="text-sm text-muted-foreground mt-1">
                Allow parents to view your profile and suggest matches
              </p>
            </div>
            <Switch
              id="parentalAccess"
              checked={settings.parentalAccessEnabled}
              onCheckedChange={(checked) => updateSetting('parentalAccessEnabled', checked)}
            />
          </div>

          {settings.parentalAccessEnabled && (
            <>
              <Separator />

              <div className="flex items-center justify-between opacity-60">
                <div className="flex-1">
                  <Label htmlFor="parentApproval">Require My Approval</Label>
                  <p className="text-sm text-muted-foreground mt-1">
                    All interests sent by parents must be approved by you first
                  </p>
                </div>
                <Switch
                  id="parentApproval"
                  checked={settings.requireUserApproval}
                  disabled
                />
              </div>

              <Card className="p-4 bg-primary/5 border-primary/20 rounded-2xl">
                <p className="text-xs text-muted-foreground">
                  ℹ️ <span className="font-medium">Safety Feature:</span> For your protection, all parent-suggested
                  interests require your approval before being sent. This cannot be disabled.
                </p>
              </Card>
            </>
          )}
        </Card>
      </div>

      {/* Support Section */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-chart-4" />
          <h3>Support & Resources</h3>
        </div>
        <Card className="p-5 rounded-2xl space-y-3">
          <Button variant="outline" className="w-full justify-start rounded-full">
            Help Center
          </Button>
          <Button variant="outline" className="w-full justify-start rounded-full">
            Safety Guidelines
          </Button>
          <Button variant="outline" className="w-full justify-start rounded-full">
            Report a Problem
          </Button>
          <Button variant="outline" className="w-full justify-start rounded-full">
            Community Guidelines
          </Button>
        </Card>
      </div>

      {/* Reassurance Card */}
      <Card className="p-5 bg-gradient-to-br from-primary/5 to-secondary/5 border-primary/20 rounded-3xl">
        <div className="text-center space-y-2">
          <Heart className="w-8 h-8 text-primary mx-auto" />
          <p className="text-sm">
            Your safety and comfort are our highest priorities. We're here to support your journey every step of the
            way. 💛
          </p>
        </div>
      </Card>

      {/* Account Actions */}
      <div className="space-y-3">
        <Button variant="outline" className="w-full rounded-full">
          Edit Profile
        </Button>
        <Button variant="outline" className="w-full rounded-full text-muted-foreground">
          Log Out
        </Button>
      </div>
    </div>
  );
}