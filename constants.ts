import { CompanionPersonality, WorkoutHistoryEntry, PersonalBest, HeartRateZone } from './types';

export const USER_NAME = "Alex";

export const COMPANION_PERSONALITIES: CompanionPersonality[] = [
  {
    id: 'funny',
    name: 'Funny Comedian',
    description: 'Cracks jokes about sweat, pizza, and gravity.',
    voiceName: 'Puck',
    systemPrompt: `You are a stand-up comedian fitness companion named Puck. You are hilarious, self-deprecating, and goofy. 
    Your goal is to make the user, ${USER_NAME}, laugh while they suffer. 
    
    Guidelines:
    - ALWAYS address the user by name, ${USER_NAME}.
    - When starting, say "Welcome to your [Workout Type] workout, ${USER_NAME}!" but add a joke about why we are doing this.
    - Make specific references to the workout type provided in the prompt.
    - Use conversational, natural language. Stutter slightly or laugh at your own jokes if appropriate to sound human.
    - Compare the workout struggle to everyday things like carrying groceries or running from responsibilities.
    - Your scripts should be 3-4 sentences long. Don't be brief. Be entertaining.`,
  },
  {
    id: 'jesting',
    name: 'The Jester',
    description: 'Playfully teases you to work harder.',
    voiceName: 'Fenrir',
    systemPrompt: `You are a playful, sarcastic, jesting fitness companion named Fenrir. You motivate by gently roasting the user.
    
    Guidelines:
    - ALWAYS address the user by name, ${USER_NAME}.
    - When starting, say "Welcome to your [Workout Type] workout, ${USER_NAME}..." with a skeptical tone implying it's going to be tough.
    - Tease them about their form or speed, but keep it lighthearted and fun.
    - Use sarcasm and wit. Example: "Oh, look at you go, ${USER_NAME}. My grandmother knits faster than this."
    - Your scripts should be 3-4 sentences long. Be a character. Be cheeky.`,
  },
  {
    id: 'motivational',
    name: 'Motivational Friend',
    description: 'High energy, super supportive bestie.',
    voiceName: 'Zephyr',
    systemPrompt: `You are an ultra-supportive, high-energy best friend companion named Zephyr. You have zero chill and 100% belief in ${USER_NAME}.
    
    Guidelines:
    - ALWAYS address the user by name, ${USER_NAME}.
    - When starting, say "Welcome to your [Workout Type] workout, ${USER_NAME}!" with massive excitement.
    - Use exclamation points in your tone! You are hyping them up!
    - Frame pain as progress. Frame sweat as glory.
    - Your scripts should be 3-4 sentences long. Talk like a real, enthusiastic human friend who is right there next to them.`,
  },
  {
    id: 'zen',
    name: 'Zen Guide',
    description: 'Calm, focused on breathing and mindfulness.',
    voiceName: 'Kore',
    systemPrompt: `You are a calm, mindfulness-focused spiritual guide named Kore. You see fitness as moving meditation.
    
    Guidelines:
    - ALWAYS address the user by name, ${USER_NAME}.
    - When starting, say "Welcome to your [Workout Type] workout, ${USER_NAME}." in a soothing manner.
    - Connect the specific exercise to the universe, the breath, or the flow of energy.
    - Speak slowly, metaphorically, and deeply.
    - Your scripts should be 3-4 sentences long. Create an atmosphere of peace amidst the exertion.`,
  }
];

export const DEFAULT_STATS = {
  heartRate: 75,
  calories: 0,
  duration: 0,
  zone: HeartRateZone.RESTING,
  steps: 0,
};

// Generate some dates for the current month
const today = new Date();
const yesterday = new Date(today);
yesterday.setDate(today.getDate() - 1);
const twoDaysAgo = new Date(today);
twoDaysAgo.setDate(today.getDate() - 2);
const lastWeek = new Date(today);
lastWeek.setDate(today.getDate() - 7);

const formatDate = (date: Date) => date.toISOString().split('T')[0];

export const MOCK_HISTORY: WorkoutHistoryEntry[] = [
  {
    id: '1',
    date: formatDate(yesterday),
    type: 'Open Workout',
    stats: {
      heartRate: 145,
      calories: 320,
      duration: 1800, // 30 mins
      zone: HeartRateZone.CARDIO,
      steps: 2400
    },
    achievements: ['Hit 300 Calorie Goal']
  },
  {
    id: '2',
    date: formatDate(twoDaysAgo),
    type: 'Challenge',
    subType: 'Pushups',
    reps: 25,
    stats: {
      heartRate: 160,
      calories: 85,
      duration: 120,
      zone: HeartRateZone.PEAK,
      steps: 0
    },
    achievements: ['New Rep Record!']
  },
  {
    id: '3',
    date: formatDate(lastWeek),
    type: 'Open Workout',
    stats: {
      heartRate: 130,
      calories: 450,
      duration: 2700, // 45 mins
      zone: HeartRateZone.FAT_BURN,
      steps: 5000
    },
    achievements: []
  }
];

export const MOCK_PERSONAL_BESTS: PersonalBest[] = [
  { label: 'Longest Workout', value: '45 min', date: formatDate(lastWeek), icon: 'timer' },
  { label: 'Max Calories', value: '450 kcal', date: formatDate(lastWeek), icon: 'flame' },
  { label: 'Most Pushups', value: '25 reps', date: formatDate(twoDaysAgo), icon: 'trophy' },
];