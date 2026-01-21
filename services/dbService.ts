
import { User, Project } from '../types';

const STORAGE_KEY_USER = 'trustfund_user';
const STORAGE_KEY_PROJECTS = 'trustfund_projects';

export const dbService = {
  // Simulate MongoDB Find/Update for User
  getUser: (): User | null => {
    const data = localStorage.getItem(STORAGE_KEY_USER);
    return data ? JSON.parse(data) : null;
  },

  saveUser: (user: User) => {
    localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(user));
  },

  clearUser: () => {
    localStorage.removeItem(STORAGE_KEY_USER);
  },

  // Projects logic
  getProjects: (initial: Project[]): Project[] => {
    const data = localStorage.getItem(STORAGE_KEY_PROJECTS);
    return data ? JSON.parse(data) : initial;
  },

  saveProjects: (projects: Project[]) => {
    localStorage.setItem(STORAGE_KEY_PROJECTS, JSON.stringify(projects));
  }
};
