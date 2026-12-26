export interface TrainingSession {
  id: string;
  label: string;
  title: string;
  isFree: boolean;
  icon: 'discover' | 'create' | 'animate';
  items: string[];
}

export const TRAINING_SESSIONS: TrainingSession[] = [
  {
    id: 'free-intro',
    label: 'Free Introductory Session',
    title: 'Discover AI',
    isFree: true,
    icon: 'discover',
    items: [
      'Introduction to artificial intelligence.',
      'Everyday and creative applications of AI.',
      'Showcase of AI-generated videos.',
      'Overview of the upcoming training.',
    ],
  },
  {
    id: 'day-1',
    label: 'Day 1 · Practical Training',
    title: 'Imagine and Create',
    isFree: false,
    icon: 'create',
    items: [
      'Understanding generative AI.',
      'Writing effective prompts.',
      'Story development.',
      'Character and scene generation.',
    ],
  },
  {
    id: 'day-2',
    label: 'Day 2 · Practical Training',
    title: 'Animate and Produce',
    isFree: false,
    icon: 'animate',
    items: [
      'Image-to-video generation.',
      'Voiceovers and sound effects.',
      'Video editing and scene assembly.',
      'Final animation showcase.',
    ],
  },
];

export const LEARNING_OUTCOMES: string[] = [
  'A better understanding of AI and its practical applications.',
  'Creative thinking, storytelling and prompting skills.',
  'An understanding of animated video production.',
  'Awareness of responsible AI use.',
];
