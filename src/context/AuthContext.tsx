import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

export interface UserProfileData {
  name: string;
  email: string;
  bio: string;
  major: string;
  year: string;
  university: string;
  timezone: string;
  studyGoal: string;
  avatar?: string;
}

export interface User extends UserProfileData {
  id: string;
  username: string;
  xp: number;
  achievements: number;
  stats: {
    totalStudyHours: string;
    currentStreak: string;
    globalRank: string;
    notesUploaded: string;
  };
  equippedBadges: string[];
  equippedTitle: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; message: string }>;
  signup: (name: string, email: string, password: string) => Promise<{ success: boolean; message: string }>;
  logout: () => void;
  updateProfile: (data: Partial<UserProfileData>) => void;
  addXp: (amount: number) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock users database (in real app, this would be a backend)
const MOCK_USERS: Record<string, User> = {
  'suyanthapa23@gmail.com': {
    id: 'suyan',
    username: 'Suyan',
    name: 'Suyan Thapa',
    email: 'suyanthapa23@gmail.com',
    bio: 'Promise of tomorrow. Computer Science major with a focus on MERN stack.',
    major: 'Computer Science',
    year: '2026',
    university: 'Trinity International',
    timezone: 'GST',
    studyGoal: '4',
    xp: 2450,
    achievements: 24,
    avatar: 'https://images.alphacoders.com/pokemon/grunge-gengar.jpg',
    stats: {
      totalStudyHours: '847h',
      currentStreak: '23 days',
      globalRank: '#127',
      notesUploaded: '156',
    },
    equippedBadges: ['badge-early-bird', 'badge-streak-master'],
    equippedTitle: 'title-scholar',
  },
};

const STORAGE_KEY = 'studyquest_auth';
const USER_DB_KEY = 'studyquest_users';

const getStoredUsers = (): Record<string, User> => {
  try {
    const stored = localStorage.getItem(USER_DB_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
    // Initialize with mock users
    localStorage.setItem(USER_DB_KEY, JSON.stringify(MOCK_USERS));
    return MOCK_USERS;
  } catch {
    return MOCK_USERS;
  }
};

const saveUsers = (users: Record<string, User>) => {
  localStorage.setItem(USER_DB_KEY, JSON.stringify(users));
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for existing session
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const userData = JSON.parse(stored);
        setUser(userData);
      } catch (e) {
        localStorage.removeItem(STORAGE_KEY);
      }
    }
    setIsLoading(false);
  }, []);

  const login = useCallback(async (email: string, password: string): Promise<{ success: boolean; message: string }> => {
    setIsLoading(true);
    
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const users = getStoredUsers();
      const foundUser = Object.values(users).find(u => u.email.toLowerCase() === email.toLowerCase());
      
      if (foundUser && password.length >= 4) {
        setUser(foundUser);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(foundUser));
        setIsLoading(false);
        return { success: true, message: 'Login successful!' };
      }
      
      setIsLoading(false);
      return { success: false, message: 'Invalid email or password' };
    } catch {
      setIsLoading(false);
      return { success: false, message: 'Login failed. Please try again.' };
    }
  }, []);

  const signup = useCallback(async (name: string, email: string, password: string): Promise<{ success: boolean; message: string }> => {
    setIsLoading(true);
    
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const users = getStoredUsers();
      
      // Check if email already exists
      const existingUser = Object.values(users).find(u => u.email.toLowerCase() === email.toLowerCase());
      if (existingUser) {
        setIsLoading(false);
        return { success: false, message: 'An account with this email already exists' };
      }
      
      // Create new user
      const username = name.split(' ')[0].toLowerCase() + Math.floor(Math.random() * 1000);
      const newUser: User = {
        id: `user-${Date.now()}`,
        username,
        name,
        email,
        bio: '',
        major: '',
        year: '2026',
        university: '',
        timezone: 'EST',
        studyGoal: '4',
        xp: 0,
        achievements: 0,
        stats: {
          totalStudyHours: '0h',
          currentStreak: '0 days',
          globalRank: '#-',
          notesUploaded: '0',
        },
        equippedBadges: [],
        equippedTitle: 'title-student',
      };
      
      // Save to database
      users[email] = newUser;
      saveUsers(users);
      
      // Create session
      setUser(newUser);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newUser));
      
      setIsLoading(false);
      return { success: true, message: 'Account created successfully!' };
    } catch {
      setIsLoading(false);
      return { success: false, message: 'Signup failed. Please try again.' };
    }
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  const updateProfile = useCallback((data: Partial<UserProfileData>) => {
    if (!user) return;
    
    const updatedUser = { ...user, ...data };
    setUser(updatedUser);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedUser));
    
    // Also update in users database
    const users = getStoredUsers();
    if (users[user.email]) {
      users[user.email] = { ...users[user.email], ...data };
      saveUsers(users);
    }
  }, [user]);

  const addXp = useCallback((amount: number) => {
    if (!user) return;
    
    const updatedUser = { 
      ...user, 
      xp: user.xp + amount,
      // Update stats based on XP
      stats: {
        ...user.stats,
        totalStudyHours: `${Math.floor((user.xp + amount) / 3)}h`,
      }
    };
    setUser(updatedUser);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedUser));
    
    // Also update in users database
    const users = getStoredUsers();
    if (users[user.email]) {
      users[user.email] = updatedUser;
      saveUsers(users);
    }
  }, [user]);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        signup,
        logout,
        updateProfile,
        addXp,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

