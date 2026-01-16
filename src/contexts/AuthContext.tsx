import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface UserProfile {
  city?: string;
  state?: string;
  children?: 'none' | '1' | '2' | '3+';
  workRoutine?: 'home' | 'mixed' | 'outside' | 'not-working';
  marriageTime?: 'up-to-2' | '3-to-5' | '6-to-10' | 'more-than-10';
  lifePhase?: 'newlywed' | 'motherhood' | 'marriage-care' | 'reorganizing' | 'deepening-faith';
  customIntro?: string;
}

interface User {
  id: string;
  name: string;
  email: string;
  currentPath?: string;
  commitmentDate: Date;
  contextAnswers?: {
    reason: string;
    expectation: string;
  };
  profile?: UserProfile;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (user: User) => void;
  logout: () => void;
  updateUser: (updates: Partial<User>) => void;
  generateUserSummary: (profile?: UserProfile) => string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Helper function to generate automatic summary
function generateSummary(profile?: UserProfile): string {
  if (!profile) return '';

  const parts: string[] = [];

  // Life phase first (most important)
  const lifePhaseLabels: Record<string, string> = {
    'newlywed': 'Recém-casada, aprendendo a vida a dois',
    'motherhood': 'Aprendendo a viver a maternidade',
    'marriage-care': 'Cuidando do casamento',
    'reorganizing': 'Em fase de reorganizar a vida',
    'deepening-faith': 'Aprofundando a fé',
  };

  if (profile.lifePhase) {
    parts.push(lifePhaseLabels[profile.lifePhase] || '');
  }

  // Children info
  const childrenLabels: Record<string, string> = {
    'none': '',
    '1': 'mãe de um filho',
    '2': 'mãe de dois filhos',
    '3+': 'mãe de três ou mais filhos',
  };

  if (profile.children && profile.children !== 'none') {
    parts.push(childrenLabels[profile.children]);
  }

  // Marriage time
  const marriageLabels: Record<string, string> = {
    'up-to-2': 'casada há até 2 anos',
    '3-to-5': 'casada há 3 a 5 anos',
    '6-to-10': 'casada há 6 a 10 anos',
    'more-than-10': 'casada há mais de 10 anos',
  };

  if (profile.marriageTime && !parts.some(p => p.includes('Recém-casada'))) {
    parts.push(marriageLabels[profile.marriageTime]);
  }

  // Combine intelligently - max 2 lines
  if (parts.length === 0) return '';
  
  // Capitalize first letter
  let summary = parts.filter(Boolean).slice(0, 2).join(', ');
  if (summary) {
    summary = summary.charAt(0).toUpperCase() + summary.slice(1);
    if (!summary.endsWith('.')) summary += '.';
  }
  
  return summary;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = (userData: User) => {
    setUser(userData);
  };

  const logout = () => {
    setUser(null);
  };

  const updateUser = (updates: Partial<User>) => {
    if (user) {
      setUser({ ...user, ...updates });
    }
  };

  const generateUserSummary = (profile?: UserProfile) => {
    return generateSummary(profile || user?.profile);
  };

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated: !!user,
      login,
      logout,
      updateUser,
      generateUserSummary
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
