// Mock user data for user profiles
// In a real app, this would come from a backend API

export interface UserStats {
  totalStudyHours: string;
  currentStreak: string;
  globalRank: string;
  notesUploaded: string;
  xp: number;
  achievements: number;
}

export interface UserAchievement {
  id: number;
  name: string;
  description: string;
  icon: string;
  unlocked: boolean;
  progress: number;
}

export interface UserNote {
  id: number;
  title: string;
  subject: string;
  rating: number;
  downloads: number;
  date: string;
}

export interface UserActivity {
  id: number;
  type: 'session' | 'achievement' | 'milestone';
  subject?: string;
  name?: string;
  duration?: string;
  xp: number;
  time: string;
}

export interface UserProfile {
  id: string;
  username: string;
  name: string;
  avatar: string;
  bio: string;
  major: string;
  year: string;
  university: string;
  isVerified: boolean;
  followers: number;
  following: number;
  stats: UserStats;
  achievements: UserAchievement[];
  topNotes: UserNote[];
  recentActivity: UserActivity[];
  equippedBadges: string[];
  equippedTitle: string;
}

export const users: Record<string, UserProfile> = {
  'Suyan': {
    id: 'suyan',
    username: 'Suyan',
    name: 'Suyan Thapa',
    avatar: 'https://images.alphacoders.com/pokemon/grunge-gengar.jpg',
    bio: 'Promise of tomorrow. Computer Science major with a focus on MERN stack. Love sharing study notes with the community!',
    major: 'Computer Science',
    year: '2026',
    university: 'Trinity International College',
    isVerified: true,
    followers: 1247,
    following: 89,
    stats: {
      totalStudyHours: '847h',
      currentStreak: '23 days',
      globalRank: '#127',
      notesUploaded: '156',
      xp: 2450,
      achievements: 24,
    },
    equippedBadges: ['badge-early-bird', 'badge-streak-master'],
    equippedTitle: 'title-scholar',
    achievements: [
      { id: 1, name: 'Early Bird', description: 'Study before 8 AM 5 times', icon: '🌅', unlocked: true, progress: 100 },
      { id: 2, name: 'Marathon', description: 'Complete 3-hour session', icon: '🏃', unlocked: true, progress: 100 },
      { id: 3, name: 'Streak Master', description: 'Maintain 30-day streak', icon: '🔥', unlocked: false, progress: 77 },
      { id: 4, name: 'Note Star', description: 'Get 100 5-star ratings', icon: '⭐', unlocked: true, progress: 100 },
      { id: 5, name: 'Team Player', description: 'Join 3 study groups', icon: '👥', unlocked: false, progress: 66 },
      { id: 6, name: 'Perfect Week', description: 'Study every day for a week', icon: '📅', unlocked: true, progress: 100 },
    ],
    topNotes: [
      { id: 1, title: 'Calculus II - Integration Techniques', subject: 'Mathematics', rating: 4.9, downloads: 342, date: '2 weeks ago' },
      { id: 2, title: 'Data Structures - Binary Trees', subject: 'Computer Science', rating: 4.8, downloads: 289, date: '1 month ago' },
      { id: 3, title: 'Organic Chemistry - Reactions', subject: 'Chemistry', rating: 4.7, downloads: 215, date: '3 weeks ago' },
      { id: 4, title: 'Physics - Newton\'s Laws', subject: 'Physics', rating: 4.5, downloads: 189, date: '1 week ago' },
    ],
    recentActivity: [
      { id: 1, type: 'session', subject: 'Calculus II', duration: '2h 15m', xp: 270, time: '2 hours ago' },
      { id: 2, type: 'achievement', name: 'Note Star unlocked', xp: 500, time: 'Yesterday' },
      { id: 3, type: 'session', subject: 'Physics', duration: '1h 45m', xp: 210, time: 'Yesterday' },
      { id: 4, type: 'milestone', name: 'Reached 800 total study hours', xp: 1000, time: '2 days ago' },
      { id: 5, type: 'session', subject: 'Data Structures', duration: '3h 00m', xp: 450, time: '3 days ago' },
    ],
  },
  'StudyBuddy': {
    id: 'AwanP',
    username: 'AwanP',
    name: 'Awan Pradhan',
    avatar: '',
    bio: 'Physics enthusiast and study partner! Always happy to help with homework questions.',
    major: 'Physics',
    year: '2026',
    university: 'Trinity International College',
    isVerified: true,
    followers: 856,
    following: 156,
    stats: {
      totalStudyHours: '523h',
      currentStreak: '7 days',
      globalRank: '#342',
      notesUploaded: '89',
      xp: 1850,
      achievements: 18,
    },
    equippedBadges: ['badge-night-owl', 'badge-note-sharer'],
    equippedTitle: 'title-student',
    achievements: [
      { id: 1, name: 'Night Owl', description: 'Study after midnight 10 times', icon: '🦉', unlocked: true, progress: 100 },
      { id: 2, name: 'Helpful Hand', description: 'Answer 50 questions', icon: '🤝', unlocked: true, progress: 78 },
      { id: 3, name: 'Physics Whiz', description: 'Score 100% on 5 physics tests', icon: '⚛️', unlocked: false, progress: 60 },
    ],
    topNotes: [
      { id: 1, title: 'Physics - Newton\'s Laws', subject: 'Physics', rating: 4.5, downloads: 189, date: '1 week ago' },
      { id: 2, title: 'Quantum Mechanics Basics', subject: 'Physics', rating: 4.3, downloads: 145, date: '2 weeks ago' },
    ],
    recentActivity: [
      { id: 1, type: 'session', subject: 'Quantum Mechanics', duration: '1h 30m', xp: 180, time: '3 hours ago' },
      { id: 2, type: 'achievement', name: 'Physics Whiz - 3/5 tests', xp: 100, time: 'Yesterday' },
    ],
  },
  'MathWhiz': {
    id: 'SaraN',
    username: 'SaraN',
    name: 'Sara Neupane',
    avatar: '',
    bio: 'Math major passionate about making complex concepts simple. Linear algebra is my love language!',
    major: 'Mathematics',
    year: '2026',
    university: 'Kasthamandap Vidyalaya',
    isVerified: true,
    followers: 2103,
    following: 67,
    stats: {
      totalStudyHours: '1205h',
      currentStreak: '45 days',
      globalRank: '#23',
      notesUploaded: '234',
      xp: 4500,
      achievements: 42,
    },
    equippedBadges: ['badge-streak-master', 'badge-champion'],
    equippedTitle: 'title-master',
    achievements: [
      { id: 1, name: 'Streak Master', description: 'Maintain 30-day streak', icon: '🔥', unlocked: true, progress: 100 },
      { id: 2, name: 'Champion', description: 'Win leaderboard 5 times', icon: '🏆', unlocked: true, progress: 100 },
      { id: 3, name: 'Math Genius', description: 'Solve 100 complex problems', icon: '🧮', unlocked: true, progress: 100 },
    ],
    topNotes: [
      { id: 1, title: 'Linear Algebra - Matrix Operations', subject: 'Mathematics', rating: 4.9, downloads: 456, date: '1 week ago' },
      { id: 2, title: 'Calculus III - Multivariable', subject: 'Mathematics', rating: 4.8, downloads: 389, date: '2 weeks ago' },
      { id: 3, title: 'Statistics - Probability', subject: 'Statistics', rating: 4.7, downloads: 312, date: '3 weeks ago' },
    ],
    recentActivity: [
      { id: 1, type: 'session', subject: 'Differential Equations', duration: '3h 00m', xp: 360, time: '1 hour ago' },
      { id: 2, type: 'milestone', name: 'Reached 1200 study hours!', xp: 500, time: 'Today' },
      { id: 3, type: 'achievement', name: 'Math Genius badge unlocked', xp: 300, time: '2 days ago' },
    ],
  },
  'Sujit Sharma': {
    id: 'sujit-sharma',
    username: 'SujitSharma',
    name: 'Sujit Sharma',
    avatar: '',
    bio: 'Mathematics enthusiast who loves calculus and statistics. Believer in consistent practice and clear explanations.',
    major: 'Mathematics',
    year: '2027',
    university: 'National College of Engineering',
    isVerified: false,
    followers: 342,
    following: 78,
    stats: {
      totalStudyHours: '456h',
      currentStreak: '12 days',
      globalRank: '#245',
      notesUploaded: '45',
      xp: 1890,
      achievements: 15,
    },
    equippedBadges: ['badge-focus-master', 'badge-dedicated'],
    equippedTitle: 'title-scholar',
    achievements: [
      { id: 1, name: 'Focus Master', description: 'Complete 10 focus sessions', icon: '🎯', unlocked: true, progress: 100 },
      { id: 2, name: 'Dedicated', description: 'Study 7 days in a row', icon: '💪', unlocked: true, progress: 100 },
      { id: 3, name: 'Math Wizard', description: 'Score 90%+ in 5 math exams', icon: '🧮', unlocked: false, progress: 80 },
      { id: 4, name: 'Early Bird', description: 'Study before 7 AM', icon: '🌅', unlocked: false, progress: 40 },
    ],
    topNotes: [
      { id: 1, title: 'Calculus II - Integration Techniques', subject: 'Mathematics', rating: 4.8, downloads: 234, date: '3 days ago' },
      { id: 2, title: 'Linear Algebra - Matrix Operations', subject: 'Mathematics', rating: 4.7, downloads: 198, date: '1 week ago' },
      { id: 3, title: 'Statistics - Probability Distribution', subject: 'Mathematics', rating: 4.6, downloads: 156, date: '2 weeks ago' },
    ],
    recentActivity: [
      { id: 1, type: 'session', subject: 'Calculus II', duration: '2h 00m', xp: 240, time: '1 hour ago' },
      { id: 2, type: 'session', subject: 'Statistics', duration: '1h 30m', xp: 180, time: '4 hours ago' },
      { id: 3, type: 'milestone', name: '12-day streak achieved!', xp: 200, time: 'Today' },
      { id: 4, type: 'session', subject: 'Linear Algebra', duration: '2h 30m', xp: 300, time: 'Yesterday' },
    ],
  },
  'Abhi Manandhar': {
    id: 'abhi-manandhar',
    username: 'AbhiMan',
    name: 'Abhi Manandhar',
    avatar: '',
    bio: 'History buff and arts lover. Exploring the intersection of technology and humanities. Always curious!',
    major: 'History',
    year: '2027',
    university: 'Kathmandu University',
    isVerified: false,
    followers: 567,
    following: 123,
    stats: {
      totalStudyHours: '678h',
      currentStreak: '18 days',
      globalRank: '#189',
      notesUploaded: '67',
      xp: 2340,
      achievements: 19,
    },
    equippedBadges: ['badge-bookworm', 'badge-note-sharer'],
    equippedTitle: 'title-explorer',
    achievements: [
      { id: 1, name: 'Bookworm', description: 'Read 10 academic papers', icon: '📖', unlocked: true, progress: 100 },
      { id: 2, name: 'Note Sharer', description: 'Share 20 quality notes', icon: '📝', unlocked: true, progress: 100 },
      { id: 3, name: 'History Buff', description: 'Complete 5 history modules', icon: '📜', unlocked: false, progress: 60 },
      { id: 4, name: 'Explorer', description: 'Discover 15 new topics', icon: '🧭', unlocked: false, progress: 73 },
    ],
    topNotes: [
      { id: 1, title: 'Data Structures - Binary Trees', subject: 'Computer Science', rating: 4.9, downloads: 567, date: '5 days ago' },
      { id: 2, title: 'World History - Renaissance Era', subject: 'History', rating: 4.4, downloads: 98, date: '1 week ago' },
      { id: 3, title: 'Art & Culture - Nepali Traditional Arts', subject: 'Arts', rating: 4.8, downloads: 123, date: '2 days ago' },
      { id: 4, title: 'Statistics - Probability Distribution', subject: 'Mathematics', rating: 4.7, downloads: 267, date: '3 weeks ago' },
    ],
    recentActivity: [
      { id: 1, type: 'session', subject: 'World History', duration: '1h 45m', xp: 210, time: '2 hours ago' },
      { id: 2, type: 'session', subject: 'Art History', duration: '2h 00m', xp: 240, time: '5 hours ago' },
      { id: 3, type: 'achievement', name: 'Bookworm badge unlocked', xp: 150, time: 'Yesterday' },
      { id: 4, type: 'session', subject: 'Data Structures', duration: '3h 00m', xp: 360, time: 'Yesterday' },
    ],
  },
  'Misan Pokhrel': {
    id: 'misan-pokhrel',
    username: 'MisanP',
    name: 'Misan Pokhrel',
    avatar: '',
    bio: 'Coding by day, physics by night. JavaScript enthusiast and problem solver. Love building useful tools!',
    major: 'Computer Science',
    year: '2026',
    university: 'Pulchowk Engineering College',
    isVerified: true,
    followers: 892,
    following: 156,
    stats: {
      totalStudyHours: '934h',
      currentStreak: '31 days',
      globalRank: '#78',
      notesUploaded: '89',
      xp: 3890,
      achievements: 28,
    },
    equippedBadges: ['badge-night-owl', 'badge-fast-learner', 'badge-innovator'],
    equippedTitle: 'title-master',
    achievements: [
      { id: 1, name: 'Night Owl', description: 'Code after midnight 15 times', icon: '🦉', unlocked: true, progress: 100 },
      { id: 2, name: 'Fast Learner', description: 'Complete 10 courses', icon: '⚡', unlocked: true, progress: 100 },
      { id: 3, name: 'Innovator', description: 'Create 5 useful projects', icon: '💡', unlocked: false, progress: 60 },
      { id: 4, name: 'Code Ninja', description: 'Solve 100 coding problems', icon: '🥷', unlocked: false, progress: 45 },
      { id: 5, name: 'Streak Master', description: 'Maintain 30-day streak', icon: '🔥', unlocked: true, progress: 100 },
    ],
    topNotes: [
      { id: 1, title: 'Physics - Newton\'s Laws', subject: 'Physics', rating: 4.5, downloads: 189, date: '1 week ago' },
      { id: 2, title: 'JavaScript - Async/Await Patterns', subject: 'Computer Science', rating: 4.8, downloads: 342, date: '3 days ago' },
      { id: 3, title: 'Political Science - Nepal\'s Constitution', subject: 'Political Science', rating: 4.3, downloads: 87, date: '2 weeks ago' },
      { id: 4, title: 'English Literature - Shakespeare Sonnets', subject: 'English', rating: 4.9, downloads: 276, date: '5 days ago' },
    ],
    recentActivity: [
      { id: 1, type: 'session', subject: 'JavaScript', duration: '3h 00m', xp: 360, time: '30 mins ago' },
      { id: 2, type: 'session', subject: 'Physics', duration: '2h 15m', xp: 270, time: '6 hours ago' },
      { id: 3, type: 'milestone', name: '31-day streak achieved!', xp: 500, time: 'Today' },
      { id: 4, type: 'achievement', name: 'Fast Learner badge unlocked', xp: 200, time: 'Yesterday' },
      { id: 5, type: 'session', subject: 'English Literature', duration: '1h 30m', xp: 180, time: 'Yesterday' },
    ],
  },
  'Rihan Buda': {
    id: 'rihan-buda',
    username: 'RihanB',
    name: 'Rihan Buda',
    avatar: '',
    bio: 'Passionate about chemistry and geography. Nepal\'s mountains and chemical reactions fascinate me equally!',
    major: 'Chemistry',
    year: '2027',
    university: 'Birendra Memorial College',
    isVerified: false,
    followers: 234,
    following: 89,
    stats: {
      totalStudyHours: '345h',
      currentStreak: '8 days',
      globalRank: '#412',
      notesUploaded: '34',
      xp: 1250,
      achievements: 12,
    },
    equippedBadges: ['badge-early-bird', 'badge-social-butterfly'],
    equippedTitle: 'title-student',
    achievements: [
      { id: 1, name: 'Early Bird', description: 'Study before 7 AM 3 times', icon: '🌅', unlocked: true, progress: 100 },
      { id: 2, name: 'Social Butterfly', description: 'Connect with 10 study partners', icon: '🦋', unlocked: false, progress: 50 },
      { id: 3, name: 'Chemistry Star', description: 'Complete 5 chemistry modules', icon: '🧪', unlocked: false, progress: 60 },
      { id: 4, name: 'Mountain Explorer', description: 'Learn about 10 geographical features', icon: '🏔️', unlocked: false, progress: 30 },
    ],
    topNotes: [
      { id: 1, title: 'Organic Chemistry - Functional Groups', subject: 'Chemistry', rating: 4.6, downloads: 145, date: '4 days ago' },
      { id: 2, title: 'Nepali Grammar - Sandhi Rules', subject: 'Nepali', rating: 4.6, downloads: 89, date: '1 week ago' },
      { id: 3, title: 'Geography - Nepal\'s Physical Features', subject: 'Geography', rating: 4.6, downloads: 134, date: '2 weeks ago' },
      { id: 4, title: 'Accounting - Balance Sheet Basics', subject: 'Accounting', rating: 4.5, downloads: 145, date: '3 days ago' },
    ],
    recentActivity: [
      { id: 1, type: 'session', subject: 'Organic Chemistry', duration: '2h 00m', xp: 240, time: '3 hours ago' },
      { id: 2, type: 'session', subject: 'Geography', duration: '1h 30m', xp: 180, time: 'Yesterday' },
      { id: 3, type: 'session', subject: 'Accounting', duration: '1h 45m', xp: 210, time: 'Yesterday' },
      { id: 4, type: 'session', subject: 'Nepali Grammar', duration: '1h 00m', xp: 120, time: '2 days ago' },
    ],
  },
};

export const getUserByUsername = (username: string): UserProfile | undefined => {
  return users[username];
};

export const getUserById = (id: string): UserProfile | undefined => {
  return Object.values(users).find(user => user.id === id);
};

