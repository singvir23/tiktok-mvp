import { Comment } from '@/types';

// Dummy comments generator
const generateComments = (count: number, videoId: string): Comment[] => {
  const usernames = [
    '@user123', '@happyvibes', '@techguru99', '@foodlover', '@travelbug',
    '@fitnessqueen', '@gamerpro', '@musicfan', '@artlover', '@catmom',
    '@dogdad', '@bookworm', '@coffeelover', '@plantparent', '@yogalife'
  ];

  const commentTemplates = [
    'This is amazing! 😍',
    'Love this so much!',
    'Can\'t stop watching this!',
    'You\'re so talented! 🔥',
    'This made my day!',
    'Absolutely beautiful!',
    'How did you do this?!',
    'Need a tutorial ASAP!',
    'This is goals! 💯',
    'Obsessed with this!',
    'This deserves more views!',
    'So underrated!',
    'My new favorite!',
    'Playing this on repeat!',
    'The best I\'ve seen!',
    'Incredible work!',
    'This hits different!',
    'Can\'t believe this is real!',
    'Wow just wow!',
    'You never miss!',
  ];

  const comments: Comment[] = [];
  const now = Date.now();

  for (let i = 0; i < count; i++) {
    const username = usernames[Math.floor(Math.random() * usernames.length)];
    const text = commentTemplates[Math.floor(Math.random() * commentTemplates.length)];
    const timestamp = now - Math.floor(Math.random() * 7 * 24 * 60 * 60 * 1000); // Random time within last week
    const likes = Math.floor(Math.random() * 1000);

    comments.push({
      id: `${videoId}-comment-${i}`,
      username,
      text,
      timestamp,
      likes,
    });
  }

  // Sort by timestamp (newest first)
  return comments.sort((a, b) => b.timestamp - a.timestamp);
};

export { generateComments };
