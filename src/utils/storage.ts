export interface StudentProfile {
  id: string;
  name: string;
  photo: string;
  age: number;
  address: string;
  collegeName: string;
  course: string;
  year: string;
  phoneNumber: string;
  createdAt: string;
}

export interface BusPass {
  id: string;
  passId: string;
  studentId: string;
  from: string;
  to: string;
  duration: 'monthly' | 'quarterly';
  validFrom: string;
  validUntil: string;
  createdAt: string;
}

const PROFILE_KEY = 'studentProfile';
const PASS_KEY = 'studentPass';

export const generateId = (): string => {
  return Math.random().toString(36).substring(2, 9).toUpperCase();
};

export const generatePassId = (): string => {
  const prefix = 'BP';
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `${prefix}-${timestamp}-${random}`;
};

export const saveProfile = (profile: StudentProfile): void => {
  localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
};

export const getProfile = (): StudentProfile | null => {
  const data = localStorage.getItem(PROFILE_KEY);
  return data ? JSON.parse(data) : null;
};

export const deleteProfile = (): void => {
  localStorage.removeItem(PROFILE_KEY);
  localStorage.removeItem(PASS_KEY);
};

export const saveBusPass = (pass: BusPass): void => {
  localStorage.setItem(PASS_KEY, JSON.stringify(pass));
};

export const getBusPass = (): BusPass | null => {
  const data = localStorage.getItem(PASS_KEY);
  return data ? JSON.parse(data) : null;
};

export const deleteBusPass = (): void => {
  localStorage.removeItem(PASS_KEY);
};

export const calculateValidity = (duration: 'monthly' | 'quarterly'): { from: string; until: string } => {
  const now = new Date();
  const from = now.toISOString().split('T')[0];
  
  const until = new Date(now);
  if (duration === 'monthly') {
    until.setMonth(until.getMonth() + 1);
  } else {
    until.setMonth(until.getMonth() + 3);
  }
  
  return { from, until: until.toISOString().split('T')[0] };
};

export const formatDate = (dateString: string): string => {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

export const isPassValid = (pass: BusPass): boolean => {
  const today = new Date();
  const validUntil = new Date(pass.validUntil);
  return today <= validUntil;
};
