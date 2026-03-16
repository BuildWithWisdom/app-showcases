export interface MatchData {
  id: string;
  name: string;
  age: number;
  profession: string;
  matchPercentage: number;
  color: string;
  height: number;
  image: any;
}

const IMAGES = [
  require('../../../../assets/images/Dating app images/Female_character_similar_to_image_040a5157c2.jpeg'),
  require('../../../../assets/images/Dating app images/Female_character_similar_to_image_08b5f8dc32.jpeg'),
  require('../../../../assets/images/Dating app images/Female_character_similar_to_image_0d9bbba3dc.jpeg'),
  require('../../../../assets/images/Dating app images/Female_character_similar_to_image_448ce7bb1b.jpeg'),
  require('../../../../assets/images/Dating app images/Female_character_similar_to_image_53c8ccb60d.jpeg'),
  require('../../../../assets/images/Dating app images/Female_character_similar_to_image_9dd36bf317.jpeg'),
  require('../../../../assets/images/Dating app images/Female_character_similar_to_image_b43933c8af.jpeg'),
  require('../../../../assets/images/Dating app images/Female_character_similar_to_image_c1a131cc02.jpeg'),
  require('../../../../assets/images/Dating app images/Female_character_similar_to_image_d138287d6b.jpeg'),
  require('../../../../assets/images/Dating app images/Generate_image_similar_style_020423e3db.jpeg'),
  require('../../../../assets/images/Dating app images/Generate_image_similar_style_1badd0f62f.jpeg'),
  require('../../../../assets/images/Dating app images/Generate_image_similar_style_41cefaff93.jpeg'),
  require('../../../../assets/images/Dating app images/Generate_image_similar_style_5243d6a567.jpeg'),
  require('../../../../assets/images/Dating app images/Generate_image_similar_style_64bcb10a4f.jpeg'),
  require('../../../../assets/images/Dating app images/Generate_image_similar_style_ac04cc08bf.jpeg'),
  require('../../../../assets/images/Dating app images/Generate_image_similar_style_cce5e58788.jpeg'),
];

// Helper to shuffle array so we get a good mix of male and female pictures
const shuffleArray = <T>(array: T[]) => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

// We create separate shuffled arrays so the match tab and swipe tab 
// don't always have the exact same order of pictures
const SHUFFLED_IMAGES_MATCHES = shuffleArray(IMAGES);
const SHUFFLED_IMAGES_SWIPE = shuffleArray(IMAGES);

const NAMES = ['Alina', 'Jessica', 'Sarah', 'Emily', 'Chloe', 'Elena', 'Mia', 'Sophia', 'Olivia', 'Isabella', 'Ava', 'Emma', 'Charlotte', 'Amelia', 'Evelyn', 'Harper', 'Abigail', 'Elizabeth', 'Sofia', 'Avery', 'Ella', 'Scarlett', 'Grace', 'Victoria', 'Riley', 'Aria', 'Lily', 'Anna', 'Zoey', 'Penelope'];
const PROFESSIONS = ['Photographer', 'UI Designer', 'Marketing', 'Software Eng', 'Writer', 'Student', 'Architect', 'Product Manager', 'Teacher', 'Nurse', 'Doctor', 'Chef', 'Artist', 'Musician', 'Dancer', 'Yoga Instructor', 'Personal Trainer', 'Therapist', 'Consultant', 'Financial Analyst', 'Lawyer', 'Journalist', 'Event Planner', 'Interior Designer', 'Real Estate Agent', 'Barista', 'Bartender', 'Flight Attendant', 'Veterinarian', 'Biologist'];
const COLORS = ['#FF758C', '#8A2BE2', '#4CAF50', '#E91E63', '#00BCD4', '#FF9800', '#F44336', '#9C27B0', '#3F51B5', '#009688', '#FFEB3B', '#795548', '#607D8B', '#FF5722', '#CDDC39'];

export const DUMMY_MATCHES: MatchData[] = Array.from({ length: IMAGES.length }).map((_, i) => ({
  id: `m_${i + 1}`,
  name: NAMES[i % NAMES.length],
  age: 20 + (i % 10),
  profession: PROFESSIONS[i % PROFESSIONS.length],
  matchPercentage: 80 + (i % 20),
  color: COLORS[i % COLORS.length],
  height: 200 + (i % 3) * 40 + (i % 2) * 20, // Variation in heights for masonry: 200, 220, 240, 260, 280, 300
  image: SHUFFLED_IMAGES_MATCHES[i],
}));

export interface SwipeableCardData {
  id: string;
  name: string;
  age: number;
  profession: string;
  color: string;
  isOnline: boolean;
  image: any;
}

export const DUMMY_SWIPE_CARDS: SwipeableCardData[] = Array.from({ length: IMAGES.length }).map((_, i) => ({
  id: `c_${i + 1}`,
  name: `${NAMES[(i + 5) % NAMES.length]} ${NAMES[(i + 10) % NAMES.length].charAt(0)}.`,
  age: 21 + (i % 8),
  profession: PROFESSIONS[(i + 7) % PROFESSIONS.length],
  color: COLORS[(i + 3) % COLORS.length],
  isOnline: i % 3 === 0, // Every 3rd person is online
  image: SHUFFLED_IMAGES_SWIPE[i],
}));
