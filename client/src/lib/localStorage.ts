export interface UserProfile {
  firstName: string;
  lastName: string;
  clinicianCode: string;
  email: string;
  password: string;
  age: string;
  dueDate: string;
  height: string;
  prePregnancyWeight: string;
  currentWeight: string;
  ethnicity: string;
  diabetesMedication: string;
  otherMedication: string;
}

export interface GlucoseEntry {
  id: string;
  date: string;
  time: string;
  value: number;
  tag?: string;
  notes?: string;
}

export interface MealEntry {
  id: string;
  date: string;
  time: string;
  description: string;
  glucoseRange: "High" | "Medium" | "Low";
  specificGlucose?: number;
  notes?: string;
  photo?: string;
}

export interface ExerciseEntry {
  id: string;
  date: string;
  time: string;
  description: string;
  duration: string;
  intensity: "High" | "Medium" | "Low";
  notes?: string;
}

export interface GlucoseTargets {
  fasting: { min: number; max: number };
  oneHourPostMeal: { min: number; max: number };
  twoHourPostMeal: { min: number; max: number };
}

export interface DailyNote {
  date: string;
  note: string;
}

const KEYS = {
  USER_PROFILE: 'gdm_user_profile',
  GLUCOSE_ENTRIES: 'gdm_glucose_entries',
  MEAL_ENTRIES: 'gdm_meal_entries',
  EXERCISE_ENTRIES: 'gdm_exercise_entries',
  GLUCOSE_TARGETS: 'gdm_glucose_targets',
  DAILY_NOTES: 'gdm_daily_notes',
  IS_LOGGED_IN: 'gdm_is_logged_in',
};

export const localStorage = {
  getUserProfile: (): UserProfile | null => {
    const data = window.localStorage.getItem(KEYS.USER_PROFILE);
    return data ? JSON.parse(data) : null;
  },

  setUserProfile: (profile: UserProfile) => {
    window.localStorage.setItem(KEYS.USER_PROFILE, JSON.stringify(profile));
  },

  getGlucoseEntries: (): GlucoseEntry[] => {
    const data = window.localStorage.getItem(KEYS.GLUCOSE_ENTRIES);
    return data ? JSON.parse(data) : [];
  },

  addGlucoseEntry: (entry: Omit<GlucoseEntry, 'id'>) => {
    const entries = localStorage.getGlucoseEntries();
    const newEntry = { ...entry, id: Date.now().toString() };
    entries.push(newEntry);
    window.localStorage.setItem(KEYS.GLUCOSE_ENTRIES, JSON.stringify(entries));
    return newEntry;
  },

  updateGlucoseEntry: (id: string, entry: Partial<GlucoseEntry>) => {
    const entries = localStorage.getGlucoseEntries();
    const index = entries.findIndex(e => e.id === id);
    if (index !== -1) {
      entries[index] = { ...entries[index], ...entry };
      window.localStorage.setItem(KEYS.GLUCOSE_ENTRIES, JSON.stringify(entries));
    }
  },

  deleteGlucoseEntry: (id: string) => {
    const entries = localStorage.getGlucoseEntries().filter(e => e.id !== id);
    window.localStorage.setItem(KEYS.GLUCOSE_ENTRIES, JSON.stringify(entries));
  },

  getMealEntries: (): MealEntry[] => {
    const data = window.localStorage.getItem(KEYS.MEAL_ENTRIES);
    return data ? JSON.parse(data) : [];
  },

  addMealEntry: (entry: Omit<MealEntry, 'id'>) => {
    const entries = localStorage.getMealEntries();
    const newEntry = { ...entry, id: Date.now().toString() };
    entries.push(newEntry);
    window.localStorage.setItem(KEYS.MEAL_ENTRIES, JSON.stringify(entries));
    return newEntry;
  },

  updateMealEntry: (id: string, entry: Partial<MealEntry>) => {
    const entries = localStorage.getMealEntries();
    const index = entries.findIndex(e => e.id === id);
    if (index !== -1) {
      entries[index] = { ...entries[index], ...entry };
      window.localStorage.setItem(KEYS.MEAL_ENTRIES, JSON.stringify(entries));
    }
  },

  deleteMealEntry: (id: string) => {
    const entries = localStorage.getMealEntries().filter(e => e.id !== id);
    window.localStorage.setItem(KEYS.MEAL_ENTRIES, JSON.stringify(entries));
  },

  getExerciseEntries: (): ExerciseEntry[] => {
    const data = window.localStorage.getItem(KEYS.EXERCISE_ENTRIES);
    return data ? JSON.parse(data) : [];
  },

  addExerciseEntry: (entry: Omit<ExerciseEntry, 'id'>) => {
    const entries = localStorage.getExerciseEntries();
    const newEntry = { ...entry, id: Date.now().toString() };
    entries.push(newEntry);
    window.localStorage.setItem(KEYS.EXERCISE_ENTRIES, JSON.stringify(entries));
    return newEntry;
  },

  updateExerciseEntry: (id: string, entry: Partial<ExerciseEntry>) => {
    const entries = localStorage.getExerciseEntries();
    const index = entries.findIndex(e => e.id === id);
    if (index !== -1) {
      entries[index] = { ...entries[index], ...entry };
      window.localStorage.setItem(KEYS.EXERCISE_ENTRIES, JSON.stringify(entries));
    }
  },

  deleteExerciseEntry: (id: string) => {
    const entries = localStorage.getExerciseEntries().filter(e => e.id !== id);
    window.localStorage.setItem(KEYS.EXERCISE_ENTRIES, JSON.stringify(entries));
  },

  getGlucoseTargets: (): GlucoseTargets => {
    const data = window.localStorage.getItem(KEYS.GLUCOSE_TARGETS);
    return data ? JSON.parse(data) : {
      fasting: { min: 3.5, max: 5.3 },
      oneHourPostMeal: { min: 4.0, max: 7.8 },
      twoHourPostMeal: { min: 4.0, max: 6.7 },
    };
  },

  setGlucoseTargets: (targets: GlucoseTargets) => {
    window.localStorage.setItem(KEYS.GLUCOSE_TARGETS, JSON.stringify(targets));
  },

  getDailyNotes: (): DailyNote[] => {
    const data = window.localStorage.getItem(KEYS.DAILY_NOTES);
    return data ? JSON.parse(data) : [];
  },

  addDailyNote: (note: DailyNote) => {
    const notes = localStorage.getDailyNotes();
    const existingIndex = notes.findIndex(n => n.date === note.date);
    if (existingIndex !== -1) {
      notes[existingIndex] = note;
    } else {
      notes.push(note);
    }
    window.localStorage.setItem(KEYS.DAILY_NOTES, JSON.stringify(notes));
  },

  isLoggedIn: (): boolean => {
    return window.localStorage.getItem(KEYS.IS_LOGGED_IN) === 'true';
  },

  setLoggedIn: (value: boolean) => {
    window.localStorage.setItem(KEYS.IS_LOGGED_IN, value.toString());
  },

  logout: () => {
    window.localStorage.setItem(KEYS.IS_LOGGED_IN, 'false');
  },
};
