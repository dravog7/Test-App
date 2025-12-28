import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Checkbox } from './ui/checkbox';
import { Slider } from './ui/slider';
import { Heart, Sparkles, Users } from 'lucide-react';

interface OnboardingProps {
  onComplete: () => void;
}

export function Onboarding({ onComplete }: OnboardingProps) {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    age: 25,
    location: '',
    values: [] as string[],
    interests: [] as string[],
    dealbreakers: [] as string[],
    ageRange: [23, 35] as [number, number],
    maxDistance: 50,
  });

  const valueOptions = [
    'Honesty',
    'Kindness',
    'Ambition',
    'Creativity',
    'Family',
    'Adventure',
    'Empathy',
    'Intelligence',
    'Humor',
    'Spirituality',
  ];

  const interestOptions = [
    'Reading',
    'Travel',
    'Cooking',
    'Fitness',
    'Art',
    'Music',
    'Technology',
    'Nature',
    'Photography',
    'Volunteering',
  ];

  const dealbreakerOptions = [
    // Lifestyle
    'Smoking',
    'Drinking',
    'Drug use',
    'No physical activity',
    // Personal
    'Poor communication',
    'Dishonesty',
    'Lack of ambition',
    'No sense of humor',
    // Relationship
    'Different life goals',
    'Long distance',
    'No family values',
    'Jealousy',
    // Social
    'Political extremes',
    'Disrespectful behavior',
    'No social life',
    'Workaholic',
    // Personality
    'Arrogance',
    'Negativity',
    'Controlling behavior',
    'Lack of empathy',
    // Spirituality
    'Different religious beliefs',
    'No spiritual connection',
    'Incompatible values',
    'Closed-mindedness',
  ];

  const toggleValue = (value: string) => {
    setFormData((prev) => ({
      ...prev,
      values: prev.values.includes(value)
        ? prev.values.filter((v) => v !== value)
        : [...prev.values, value],
    }));
  };

  const toggleInterest = (interest: string) => {
    setFormData((prev) => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter((i) => i !== interest)
        : [...prev.interests, interest],
    }));
  };

  const toggleDealbreaker = (dealbreaker: string) => {
    setFormData((prev) => ({
      ...prev,
      dealbreakers: prev.dealbreakers.includes(dealbreaker)
        ? prev.dealbreakers.filter((d) => d !== dealbreaker)
        : [...prev.dealbreakers, dealbreaker],
    }));
  };

  const matchCount = 47; // Mock calculation

  const steps = [
    // Step 0: Welcome
    <div key="welcome" className="space-y-6 text-center">
      <div className="flex justify-center mb-6">
        <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
          <Heart className="w-10 h-10 text-primary" />
        </div>
      </div>
      <h1 className="text-3xl">Welcome to Kitti Poyi</h1>
      <p className="text-muted-foreground max-w-md mx-auto">
        A safe space designed to help you form meaningful connections at your own pace. Your emotional well-being is our
        priority.
      </p>
      <div className="space-y-3 text-left max-w-md mx-auto pt-4">
        <div className="flex items-start gap-3">
          <Sparkles className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
          <p className="text-sm">We prioritize compatibility and shared values over superficial metrics</p>
        </div>
        <div className="flex items-start gap-3">
          <Heart className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
          <p className="text-sm">Your worth is never defined by matches or responses</p>
        </div>
        <div className="flex items-start gap-3">
          <Users className="w-5 h-5 text-secondary mt-1 flex-shrink-0" />
          <p className="text-sm">We encourage genuine, respectful interactions</p>
        </div>
      </div>
      <Button onClick={() => setStep(1)} className="mt-6 rounded-full px-8">
        Let's Begin
      </Button>
    </div>,

    // Step 1: Basic Info
    <div key="basic" className="space-y-6">
      <div className="text-center mb-6">
        <h2>Tell us about yourself</h2>
        <p className="text-muted-foreground text-sm mt-2">This helps us find compatible matches for you</p>
      </div>
      <div className="space-y-4">
        <div>
          <Label htmlFor="name">Name</Label>
          <Input
            id="name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Your name"
            className="rounded-full mt-2"
          />
        </div>
        <div>
          <Label htmlFor="age">Age: {formData.age}</Label>
          <Slider
            id="age"
            value={[formData.age]}
            onValueChange={([age]) => setFormData({ ...formData, age })}
            min={18}
            max={60}
            step={1}
            className="mt-2"
          />
        </div>
        <div>
          <Label htmlFor="location">Location</Label>
          <Input
            id="location"
            value={formData.location}
            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
            placeholder="City, Country"
            className="rounded-full mt-2"
          />
        </div>
      </div>
      <div className="flex gap-3">
        <Button variant="outline" onClick={() => setStep(0)} className="flex-1 rounded-full">
          Back
        </Button>
        <Button onClick={() => setStep(2)} className="flex-1 rounded-full" disabled={!formData.name || !formData.location}>
          Continue
        </Button>
      </div>
    </div>,

    // Step 2: Values
    <div key="values" className="space-y-6">
      <div className="text-center mb-6">
        <h2>What matters most to you?</h2>
        <p className="text-muted-foreground text-sm mt-2">Select the values that resonate with you (choose 3-5)</p>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {valueOptions.map((value) => (
          <button
            key={value}
            onClick={() => toggleValue(value)}
            className={`p-4 rounded-2xl border-2 transition-all ${formData.values.includes(value)
                ? 'border-primary bg-primary/10 text-primary'
                : 'border-border bg-card hover:border-primary/50'
              }`}
          >
            {value}
          </button>
        ))}
      </div>
      <div className="flex gap-3">
        <Button variant="outline" onClick={() => setStep(1)} className="flex-1 rounded-full">
          Back
        </Button>
        <Button
          onClick={() => setStep(3)}
          className="flex-1 rounded-full"
          disabled={formData.values.length < 3}
        >
          Continue
        </Button>
      </div>
    </div>,

    // Step 3: Interests
    <div key="interests" className="space-y-6">
      <div className="text-center mb-6">
        <h2>Your interests</h2>
        <p className="text-muted-foreground text-sm mt-2">What do you enjoy doing? (select at least 3)</p>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {interestOptions.map((interest) => (
          <button
            key={interest}
            onClick={() => toggleInterest(interest)}
            className={`p-4 rounded-2xl border-2 transition-all ${formData.interests.includes(interest)
                ? 'border-accent bg-accent/10 text-accent-foreground'
                : 'border-border bg-card hover:border-accent/50'
              }`}
          >
            {interest}
          </button>
        ))}
      </div>
      <div className="flex gap-3">
        <Button variant="outline" onClick={() => setStep(2)} className="flex-1 rounded-full">
          Back
        </Button>
        <Button
          onClick={() => setStep(4)}
          className="flex-1 rounded-full"
          disabled={formData.interests.length < 3}
        >
          Continue
        </Button>
      </div>
    </div>,

    // Step 4: Dealbreakers
    <div key="dealbreakers" className="space-y-6">
      <div className="text-center mb-6">
        <h2>Your dealbreakers</h2>
        <p className="text-muted-foreground text-sm mt-2">What are you not comfortable with? (select at least 2)</p>
      </div>
      <div className="grid grid-cols-2 gap-3 max-h-[400px] overflow-y-auto pr-2">
        {dealbreakerOptions.map((dealbreaker) => (
          <button
            key={dealbreaker}
            onClick={() => toggleDealbreaker(dealbreaker)}
            className={`p-3 rounded-2xl border-2 transition-all text-sm ${formData.dealbreakers.includes(dealbreaker)
                ? 'border-destructive bg-destructive/10 text-destructive-foreground'
                : 'border-border bg-card hover:border-destructive/50'
              }`}
          >
            {dealbreaker}
          </button>
        ))}
      </div>
      <div className="flex gap-3">
        <Button variant="outline" onClick={() => setStep(3)} className="flex-1 rounded-full">
          Back
        </Button>
        <Button
          onClick={() => setStep(5)}
          className="flex-1 rounded-full"
          disabled={formData.dealbreakers.length < 2}
        >
          Continue
        </Button>
      </div>
    </div>,

    // Step 4: Preferences
    <div key="preferences" className="space-y-6">
      <div className="text-center mb-6">
        <h2>Your preferences</h2>
        <p className="text-muted-foreground text-sm mt-2">These can be adjusted anytime in Settings</p>
      </div>
      <div className="space-y-6">
        <div>
          <Label>
            Age range: {formData.ageRange[0]} - {formData.ageRange[1]}
          </Label>
          <Slider
            value={formData.ageRange}
            onValueChange={(value) => setFormData({ ...formData, ageRange: value as [number, number] })}
            min={18}
            max={60}
            step={1}
            className="mt-2"
          />
        </div>
        <div>
          <Label>Maximum distance: {formData.maxDistance} km</Label>
          <Slider
            value={[formData.maxDistance]}
            onValueChange={([maxDistance]) => setFormData({ ...formData, maxDistance })}
            min={10}
            max={200}
            step={10}
            className="mt-2"
          />
        </div>
      </div>
      <div className="flex gap-3">
        <Button variant="outline" onClick={() => setStep(4)} className="flex-1 rounded-full">
          Back
        </Button>
        <Button onClick={() => setStep(6)} className="flex-1 rounded-full">
          Continue
        </Button>
      </div>
    </div>,

    // Step 5: Results
    <div key="results" className="space-y-6">
      <div className="text-center mb-6">
        <div className="flex justify-center mb-4">
          <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
            <Users className="w-10 h-10 text-primary" />
          </div>
        </div>
        <h2>You're all set!</h2>
        <p className="text-muted-foreground text-sm mt-2">Based on your preferences</p>
      </div>

      <Card className="p-6 bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20 rounded-3xl">
        <div className="text-center">
          <div className="text-5xl mb-2">{matchCount}</div>
          <p className="text-muted-foreground">people match your standards</p>
        </div>
      </Card>

      <Card className="p-5 bg-secondary/10 border-secondary/30 rounded-2xl">
        <p className="text-sm text-center">
          💡 <span className="text-muted-foreground">Remember: Quality over quantity. These matches share your core values and interests.</span>
        </p>
      </Card>

      <div className="space-y-3 text-center">
        <p className="text-sm text-muted-foreground">
          You can always refine your preferences in Settings to explore more matches.
        </p>
        <Button onClick={onComplete} className="w-full rounded-full" size="lg">
          Start Your Journey
        </Button>
      </div>
    </div>,
  ];

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        {step > 0 && step < 6 && (
          <div className="mb-8">
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className={`h-1.5 flex-1 rounded-full transition-all ${i <= step ? 'bg-primary' : 'bg-muted'
                    }`}
                />
              ))}
            </div>
          </div>
        )}
        <AnimatePresence>
          <motion.div key={step} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {steps[step]}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}