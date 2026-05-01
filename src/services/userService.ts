
import { UserProfile } from '../types';

const STORAGE_KEY = 'caresync_user_profile';

const DEFAULT_PROFILE: UserProfile = {
  name: 'Default User',
  phone: '+1 (000) 000-0000',
  email: 'user@example.com',
  isVerified: false,
  memberSince: new Date().toISOString()
};

export const userService = {
  getProfile: (): UserProfile => {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) {
      // Try to source from last appointment if profile doesn't exist
      const appointments = JSON.parse(localStorage.getItem('caresync_appointments') || '[]');
      if (appointments.length > 0) {
        const lastApp = appointments[0];
        const newProfile = { 
          ...DEFAULT_PROFILE, 
          name: lastApp.name, 
          phone: lastApp.phone 
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(newProfile));
        return newProfile;
      }
      return DEFAULT_PROFILE;
    }
    return JSON.parse(data);
  },

  updateProfile: (updates: Partial<UserProfile>): UserProfile => {
    const current = userService.getProfile();
    const updated = { ...current, ...updates };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return updated;
  }
};
