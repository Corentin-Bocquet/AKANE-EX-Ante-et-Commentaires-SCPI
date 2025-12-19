
import { AppState } from '../types';
import { INITIAL_CATALOGUE, STORAGE_KEY, APP_VERSION } from '../constants';

export const saveState = (state: AppState) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
};

export const loadState = (): AppState => {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      // Migration logic could go here
      return parsed;
    } catch (e) {
      console.error("Failed to load state", e);
    }
  }
  return {
    version: APP_VERSION,
    catalogue: INITIAL_CATALOGUE,
    selections: []
  };
};

export const clearState = () => {
  localStorage.removeItem(STORAGE_KEY);
  window.location.reload();
};
