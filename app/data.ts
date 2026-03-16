export interface Meditation {
  id: string;
  title: string;
  duration: string;
  imageUrl: string;
  isPremium: boolean;
}

export const meditations: Meditation[] = [
  {
    id: '1',
    title: 'Morning Awakening',
    duration: '5 min',
    imageUrl: 'https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?auto=format&fit=crop&q=80&w=400',
    isPremium: false,
  },
  {
    id: '2',
    title: 'Focus & Clarity',
    duration: '10 min',
    imageUrl: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=400',
    isPremium: false,
  },
  {
    id: '3',
    title: 'Deep Sleep Journey',
    duration: '20 min',
    imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=400',
    isPremium: true,
  },
  {
    id: '4',
    title: 'Anxiety Relief',
    duration: '15 min',
    imageUrl: 'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?auto=format&fit=crop&q=80&w=400',
    isPremium: true,
  },
  {
    id: '5',
    title: 'Stress Relief Breathing',
    duration: '8 min',
    imageUrl: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=400',
    isPremium: true,
  },
];
