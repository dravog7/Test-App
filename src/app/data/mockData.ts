// Mock data for Kitti Poyi app

export interface Profile {
  id: string;
  name: string;
  age: number;
  location: string;
  occupation: string;
  bio: string;
  values: string[];
  interests: string[];
  dealbreakers?: string[];
  imageUrl: string;
  compatibility: number;
  religion?: string;
  motherTongue?: string;
  education?: string;
  height?: string;
  responseRate?: number; // Probability of response (0-100)
  parentalAccessEnabled?: boolean;
  requireParentalApproval?: boolean;
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: Date;
}

export interface Chat {
  id: string;
  matchId: string;
  matchName: string;
  matchImage: string;
  lastMessage: string;
  lastMessageTime: Date;
  unread: number;
  messages: Message[];
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  earnedDate: Date;
}

export interface Insight {
  id: string;
  type: 'compatibility' | 'pattern' | 'strength' | 'suggestion';
  title: string;
  description: string;
  icon: string;
}

export interface Feedback {
  id: string;
  type: 'appreciated' | 'didnt-resonate';
  text: string;
  date: Date;
}

export const affirmations = [
  "Your worth is not defined by the number of matches you receive.",
  "Taking time to find the right connection is a strength, not a weakness.",
  "You deserve someone who values you for who you are.",
  "It's okay to take breaks and prioritize your emotional well-being.",
  "Every conversation is a chance to learn more about yourself.",
  "You have the courage to be authentic, and that's beautiful.",
  "Your boundaries matter and deserve to be respected.",
  "The right person will appreciate your uniqueness.",
  "You're worthy of genuine connection and meaningful conversation.",
  "Progress in relationships isn't always linear, and that's perfectly okay.",
];

export const moods = [
  { id: 'hopeful', label: 'Hopeful', emoji: '🌟', color: '#FFD4BA' },
  { id: 'calm', label: 'Calm', emoji: '🕊️', color: '#B5E7D3' },
  { id: 'curious', label: 'Curious', emoji: '🤔', color: '#E8D5F2' },
  { id: 'confident', label: 'Confident', emoji: '💪', color: '#F4A896' },
  { id: 'reflective', label: 'Reflective', emoji: '🌙', color: '#C5D9F2' },
  { id: 'anxious', label: 'Need support', emoji: '🤗', color: '#F5C6CB' },
];

export const mockProfiles: Profile[] = [
  {
    id: '1',
    name: 'Aisha',
    age: 28,
    location: 'Mumbai',
    occupation: 'Graphic Designer',
    bio: 'Finding beauty in everyday moments. Love exploring new cafes and having deep conversations about life and art.',
    values: ['Honesty', 'Creativity', 'Empathy', 'Growth mindset'],
    interests: ['Art', 'Photography', 'Cooking', 'Yoga'],
    dealbreakers: ['Smoking', 'Dishonesty', 'Arrogance'],
    imageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
    compatibility: 92,
    religion: 'Hinduism',
    motherTongue: 'Hindi',
    education: 'Bachelor of Fine Arts',
    height: '5\'5"',
    responseRate: 90,
    parentalAccessEnabled: false,
    requireParentalApproval: true,
  },
  {
    id: '2',
    name: 'Priya',
    age: 26,
    location: 'Bangalore',
    occupation: 'Software Engineer',
    bio: 'Building things that matter. Looking for someone who values kindness and intellectual conversations.',
    values: ['Kindness', 'Intelligence', 'Ambition', 'Family'],
    interests: ['Technology', 'Reading', 'Hiking', 'Music'],
    imageUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
    compatibility: 88,
    religion: 'Hinduism',
    motherTongue: 'Kannada',
    education: 'Master of Science in Computer Science',
    height: '5\'7"',
    responseRate: 85,
  },
  {
    id: '3',
    name: 'Meera',
    age: 30,
    location: 'Delhi',
    occupation: 'Teacher',
    bio: 'Passionate about education and making a difference. Seeking meaningful connection with someone who shares similar values.',
    values: ['Compassion', 'Education', 'Social justice', 'Authenticity'],
    interests: ['Teaching', 'Writing', 'Volunteering', 'Travel'],
    imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop',
    compatibility: 85,
    religion: 'Hinduism',
    motherTongue: 'Hindi',
    education: 'Bachelor of Education',
    height: '5\'3"',
    responseRate: 80,
  },
  {
    id: '4',
    name: 'Kavya',
    age: 27,
    location: 'Chennai',
    occupation: 'Marketing Manager',
    bio: 'Adventurous spirit with a love for storytelling. Looking for someone genuine to explore life with.',
    values: ['Adventure', 'Honesty', 'Humor', 'Communication'],
    interests: ['Travel', 'Food', 'Dancing', 'Movies'],
    imageUrl: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&h=400&fit=crop',
    compatibility: 81,
    religion: 'Hinduism',
    motherTongue: 'Tamil',
    education: 'Bachelor of Commerce',
    height: '5\'6"',
    responseRate: 75,
  },
];

export const mockChats: Chat[] = [
  {
    id: '1',
    matchId: '1',
    matchName: 'Aisha',
    matchImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
    lastMessage: 'That sounds wonderful! I\'d love to hear more about your project.',
    lastMessageTime: new Date(Date.now() - 1000 * 60 * 15),
    unread: 0,
    messages: [
      {
        id: '1',
        senderId: '1',
        text: 'Hi! Thanks for sending an interest. I noticed we both love photography!',
        timestamp: new Date(Date.now() - 1000 * 60 * 60),
      },
      {
        id: '2',
        senderId: 'me',
        text: 'Yes! I saw your portfolio on your profile. Your work is really inspiring.',
        timestamp: new Date(Date.now() - 1000 * 60 * 45),
      },
      {
        id: '3',
        senderId: '1',
        text: 'Thank you so much! That means a lot. What kind of photography do you enjoy?',
        timestamp: new Date(Date.now() - 1000 * 60 * 30),
      },
      {
        id: '4',
        senderId: 'me',
        text: 'I love portrait photography and capturing candid moments. I\'m actually working on a personal project right now.',
        timestamp: new Date(Date.now() - 1000 * 60 * 20),
      },
      {
        id: '5',
        senderId: '1',
        text: 'That sounds wonderful! I\'d love to hear more about your project.',
        timestamp: new Date(Date.now() - 1000 * 60 * 15),
      },
    ],
  },
  {
    id: '2',
    matchId: '2',
    matchName: 'Priya',
    matchImage: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
    lastMessage: 'How has your day been?',
    lastMessageTime: new Date(Date.now() - 1000 * 60 * 60 * 2),
    unread: 1,
    messages: [
      {
        id: '1',
        senderId: '2',
        text: 'Hi there! I saw we have a lot in common. Would love to chat!',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 3),
      },
      {
        id: '2',
        senderId: '2',
        text: 'How has your day been?',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
      },
    ],
  },
];

export const mockBadges: Badge[] = [
  {
    id: '1',
    name: 'First Step',
    description: 'Sent your first interest',
    icon: 'Heart',
    earnedDate: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3),
  },
  {
    id: '2',
    name: 'Conversation Starter',
    description: 'Initiated your first conversation',
    icon: 'MessageCircle',
    earnedDate: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2),
  },
  {
    id: '3',
    name: 'Authentic You',
    description: 'Completed your profile with thoughtful details',
    icon: 'Sparkles',
    earnedDate: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5),
  },
  {
    id: '4',
    name: 'Thoughtful Connector',
    description: 'Engaged in meaningful conversations',
    icon: 'Star',
    earnedDate: new Date(Date.now() - 1000 * 60 * 60 * 24),
  },
];

export const mockInsights: Insight[] = [
  {
    id: '1',
    type: 'compatibility',
    title: 'Shared Values',
    description: 'You tend to connect most deeply with people who value creativity and personal growth, just like you do.',
    icon: 'Heart',
  },
  {
    id: '2',
    type: 'pattern',
    title: 'Communication Style',
    description: 'Your thoughtful, empathetic communication style creates safe spaces for meaningful dialogue.',
    icon: 'MessageSquare',
  },
  {
    id: '3',
    type: 'strength',
    title: 'Your Strength',
    description: 'You\'re great at asking open-ended questions that help conversations flow naturally.',
    icon: 'Sparkles',
  },
  {
    id: '4',
    type: 'suggestion',
    title: 'Growth Opportunity',
    description: 'Consider expanding your location preferences slightly—there are wonderful matches just a bit further away.',
    icon: 'TrendingUp',
  },
];

export const mockFeedback: Feedback[] = [
  {
    id: '1',
    type: 'appreciated',
    text: 'Your thoughtful questions made the conversation really engaging.',
    date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7),
  },
  {
    id: '2',
    type: 'appreciated',
    text: 'I appreciated your honesty and authenticity.',
    date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5),
  },
  {
    id: '3',
    type: 'didnt-resonate',
    text: 'Our conversation styles seemed a bit different—I prefer more direct communication.',
    date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3),
  },
  {
    id: '4',
    type: 'appreciated',
    text: 'Your profile showed genuine personality and depth.',
    date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2),
  },
];

// Daily Questions
export interface DailyQuestion {
  id: string;
  question: string;
  scenario: string;
  options: { value: string; label: string }[];
}

export const dailyQuestions: DailyQuestion[] = [
  {
    id: '1',
    question: 'The Coffee Shop Dilemma',
    scenario: 'You\'re at a cozy cafe when someone accidentally spills coffee on your laptop. They\'re mortified and immediately offer to pay for repairs. Your laptop is old and was due for replacement anyway. What do you do?',
    options: [
      { value: 'accept', label: 'Accept their offer—they offered, and it\'s the principle' },
      { value: 'decline', label: 'Decline politely—it was an accident and no real harm done' },
      { value: 'partial', label: 'Suggest splitting the cost—meet in the middle' },
      { value: 'coffee', label: 'Ask them to buy you a coffee instead—keep it light' },
    ],
  },
  {
    id: '2',
    question: 'The Reunion Invitation',
    scenario: 'Your best friend invites you to their family reunion 4 hours away. You\'ve met their family once before. They really want you there, but you also have a project deadline coming up. What\'s your move?',
    options: [
      { value: 'go', label: 'Go—friendships are more important than work' },
      { value: 'skip', label: 'Skip it—explain honestly about the deadline' },
      { value: 'compromise', label: 'Go for a few hours—make an appearance then leave' },
      { value: 'reschedule', label: 'Ask if you can visit them another weekend instead' },
    ],
  },
  {
    id: '3',
    question: 'The Surprise Gift',
    scenario: 'A colleague you barely know gives you an expensive birthday gift. You feel uncomfortable accepting something so generous from someone you\'re not close to. How do you respond?',
    options: [
      { value: 'accept', label: 'Accept graciously—they meant well' },
      { value: 'return', label: 'Return it politely—it\'s too much' },
      { value: 'reciprocate', label: 'Accept but plan to reciprocate equally' },
      { value: 'share', label: 'Accept and share it with the team' },
    ],
  },
];

// Interests sent/received data
export interface InterestStats {
  sent: number;
  received: number;
  accepted: number;
  sentThisWeek: number;
  receivedThisWeek: number;
}

export const mockInterestStats: InterestStats = {
  sent: 12,
  received: 18,
  accepted: 5,
  sentThisWeek: 3,
  receivedThisWeek: 7,
};

// Mood insights
export interface MoodInsight {
  id: string;
  mood: string;
  count: number;
  lastLogged: Date;
  insight: string;
}

export const mockMoodInsights: MoodInsight[] = [
  {
    id: '1',
    mood: 'hopeful',
    count: 12,
    lastLogged: new Date(Date.now() - 1000 * 60 * 60 * 24),
    insight: 'You\'ve been feeling hopeful lately! This positive energy often translates into more engaging conversations.',
  },
  {
    id: '2',
    mood: 'calm',
    count: 8,
    lastLogged: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2),
    insight: 'Your calm state helps you approach connections with clarity and patience.',
  },
  {
    id: '3',
    mood: 'reflective',
    count: 5,
    lastLogged: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3),
    insight: 'Reflection is valuable—it shows you\'re thoughtful about what you\'re looking for.',
  },
];

// Match preference suggestions
export interface MatchSuggestion {
  id: string;
  title: string;
  description: string;
  potentialIncrease: number;
  action: string;
}

export const mockMatchSuggestions: MatchSuggestion[] = [
  {
    id: '1',
    title: 'Expand Age Range',
    description: 'Currently set to 25-30. Expanding to 24-32 could add 23 more compatible profiles.',
    potentialIncrease: 23,
    action: 'Adjust in Settings',
  },
  {
    id: '2',
    title: 'Include Nearby Cities',
    description: 'Adding Navi Mumbai and Thane to your location preferences could reveal 15 more matches.',
    potentialIncrease: 15,
    action: 'Update Location',
  },
  {
    id: '3',
    title: 'Add More Interests',
    description: 'Profiles with 5+ interests get 40% more compatible matches. You have 3.',
    potentialIncrease: 18,
    action: 'Edit Profile',
  },
];