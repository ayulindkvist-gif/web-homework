import { habitsAPI, profileAPI, settingsAPI } from './api.js';

const STORAGE_KEYS = {
    HABITS: 'habitTracker_habits',
    PROFILE: 'habitTracker_profile',
    SETTINGS: 'habitTracker_settings'
};

const defaultHabits = [
    {
        id: 1,
        title: 'Утренняя зарядка',
        icon: 'icons/dumbbell.svg',
        category: 'health',
        categoryName: 'Здоровье',
        frequency: 'daily',
        reminder: false,
        note: '',
        completedToday: false,
        currentProgress: 15,
        targetProgress: 20
    },
    {
        id: 2,
        title: 'Чтение книг',
        icon: 'icons/book-open.svg',
        category: 'productivity',
        categoryName: 'Развитие',
        frequency: 'daily',
        reminder: true,
        note: 'Минимум 30 минут в день',
        completedToday: false,
        currentProgress: 18,
        targetProgress: 20
    },
    {
        id: 3,
        title: 'Медитация',
        icon: 'icons/leaf.svg',
        category: 'mindfulness',
        categoryName: 'Осознанность',
        frequency: 'daily',
        reminder: false,
        note: '',
        completedToday: false,
        currentProgress: 13,
        targetProgress: 20
    },
    {
        id: 4,
        title: 'Здоровое питание',
        icon: 'icons/utensils.svg',
        category: 'health',
        categoryName: 'Здоровье',
        frequency: 'daily',
        reminder: false,
        note: '',
        completedToday: true,
        currentProgress: 20,
        targetProgress: 20
    },
    {
        id: 5,
        title: 'Пить воду (2 литра)',
        icon: 'icons/tint.svg',
        category: 'health',
        categoryName: 'Здоровье',
        frequency: 'daily',
        reminder: true,
        note: '',
        completedToday: false,
        currentProgress: 9,
        targetProgress: 20
    },
    {
        id: 6,
        title: 'Работать над проектом',
        icon: 'icons/bullseye.svg',
        category: 'productivity',
        categoryName: 'Развитие',
        frequency: 'daily',
        reminder: false,
        note: '',
        completedToday: false,
        currentProgress: 6,
        targetProgress: 20
    }
];

const defaultProfile = {
    name: 'Иван Иванов',
    email: 'ivan.ivanov@example.com',
    phone: '+7 (999) 123-45-67',
    motto: 'Каждый день — это новая возможность стать лучше!',
    goal: '',
    registrationDate: '15 января 2024',
    activeDays: 156,
    level: 'Эксперт'
};

const defaultSettings = {
    dailyReminders: true,
    weeklyReport: true,
    achievements: false,
    emailNotifications: true,
    pushNotifications: true,
    autoComplete: true,
    showPercent: true,
    showMotivation: true,
    publicProfile: true,
    publicStats: false,
    allowFriends: false
};

class Store {
    constructor() {
        this.habits = [];
        this.profile = {...defaultProfile};
        this.settings = {...defaultSettings};
        this.listeners = [];
        this.editingHabitId = null;
        this.initialized = false;
        this.init();
    }

    async init() {
        try {
            await this.loadFromServer();
            this.initialized = true;
            this.notify();
        } catch (error) {
            console.error('Failed to load data from server, using defaults:', error);
            this.habits = this.load(STORAGE_KEYS.HABITS) || [...defaultHabits];
            this.profile = this.load(STORAGE_KEYS.PROFILE) || {...defaultProfile};
            this.settings = this.load(STORAGE_KEYS.SETTINGS) || {...defaultSettings};
            this.initialized = true;
            this.notify();
        }
    }

    async loadFromServer() {
        try {
            const [habits, profile, settings] = await Promise.all([
                habitsAPI.getAll(),
                profileAPI.get(),
                settingsAPI.get()
            ]);
            this.habits = habits || [];
            
            if (profile && typeof profile === 'object' && Object.keys(profile).length > 0) {
                this.profile = { ...defaultProfile, ...profile };
            } else {
                this.profile = {...defaultProfile};
            }
            
            if (settings && typeof settings === 'object' && Object.keys(settings).length > 0) {
                this.settings = { ...defaultSettings, ...settings };
            } else {
                this.settings = {...defaultSettings};
            }
            
            console.log('Loaded profile from server:', this.profile.name, 'fields:', Object.keys(this.profile));
        } catch (error) {
            console.error('Error loading from server:', error);
            throw error;
        }
    }

    load(key) {
        try {
            const data = localStorage.getItem(key);
            return data ? JSON.parse(data) : null;
        } catch (e) {
            return null;
        }
    }

    save(key, data) {
        try {
            localStorage.setItem(key, JSON.stringify(data));
        } catch (e) {
            console.error('Failed to save to localStorage');
        }
    }

    subscribe(listener) {
        this.listeners.push(listener);
        return () => {
            this.listeners = this.listeners.filter(l => l !== listener);
        };
    }

    notify() {
        this.listeners.forEach(listener => listener());
    }

    getHabits() {
        return this.habits;
    }

    getHabitById(id) {
        return this.habits.find(h => h.id === id);
    }

    async addHabit(habit) {
        try {
            const habitData = {
                ...habit,
                completedToday: false,
                currentProgress: 0,
                targetProgress: 20
            };
            const newHabit = await habitsAPI.create(habitData);
            this.habits.push(newHabit);
            this.notify();
            return newHabit;
        } catch (error) {
            console.error('Failed to add habit via API:', error);
            const newHabit = {
                ...habit,
                id: Date.now() + Math.floor(Math.random() * 1000),
                completedToday: false,
                currentProgress: 0,
                targetProgress: 20
            };
            this.habits.push(newHabit);
            this.save(STORAGE_KEYS.HABITS, this.habits);
            this.notify();
            return newHabit;
        }
    }

    async updateHabit(id, updates) {
        try {
            const updatedHabit = await habitsAPI.patch(id, updates);
            const index = this.habits.findIndex(h => h.id === id);
            if (index !== -1) {
                this.habits[index] = updatedHabit;
            }
            this.notify();
        } catch (error) {
            console.error('Failed to update habit via API:', error);
            const index = this.habits.findIndex(h => h.id === id);
            if (index !== -1) {
                this.habits[index] = { ...this.habits[index], ...updates };
                this.save(STORAGE_KEYS.HABITS, this.habits);
                this.notify();
            }
        }
    }

    async deleteHabit(id) {
        try {
            await habitsAPI.delete(id);
            this.habits = this.habits.filter(h => h.id !== id);
            this.notify();
        } catch (error) {
            console.error('Failed to delete habit via API:', error);
            this.habits = this.habits.filter(h => h.id !== id);
            this.save(STORAGE_KEYS.HABITS, this.habits);
            this.notify();
        }
    }

    reorderHabits(draggedId, targetId, insertBefore) {
        const draggedIndex = this.habits.findIndex(h => h.id === draggedId);
        const targetIndex = this.habits.findIndex(h => h.id === targetId);

        if (draggedIndex === -1 || targetIndex === -1) return;

        const [draggedHabit] = this.habits.splice(draggedIndex, 1);
        
        let newIndex = this.habits.findIndex(h => h.id === targetId);
        if (!insertBefore) {
            newIndex++;
        }
        
        this.habits.splice(newIndex, 0, draggedHabit);
        this.save(STORAGE_KEYS.HABITS, this.habits);
        this.notify();
    }

    async toggleHabitCompletion(id) {
        const habit = this.getHabitById(id);
        if (habit) {
            const wasCompleted = habit.completedToday;
            const updates = {
                completedToday: !wasCompleted
            };
            if (!wasCompleted && habit.currentProgress < habit.targetProgress) {
                updates.currentProgress = habit.currentProgress + 1;
            }
            await this.updateHabit(id, updates);
        }
    }

    setEditingHabit(id) {
        this.editingHabitId = id;
    }

    getEditingHabit() {
        return this.editingHabitId ? this.getHabitById(this.editingHabitId) : null;
    }

    clearEditingHabit() {
        this.editingHabitId = null;
    }

    getStats() {
        const completedToday = this.habits.filter(h => h.completedToday).length;
        const maxStreak = this.habits.length > 0 
            ? Math.max(...this.habits.map(h => h.currentProgress)) 
            : 0;
        const activeHabits = this.habits.length;
        return { completedToday, maxStreak, activeHabits };
    }

    getProfile() {
        return this.profile;
    }

    async updateProfile(updates) {
        try {
            const profileToUpdate = { ...this.profile, ...updates };
            console.log('Sending profile update with fields:', Object.keys(profileToUpdate));
            const updatedProfile = await profileAPI.update(profileToUpdate);
            this.profile = updatedProfile;
            console.log('Profile updated, fields:', Object.keys(this.profile));
            this.notify();
        } catch (error) {
            console.error('Failed to update profile via API:', error);
            this.profile = { ...this.profile, ...updates };
            this.save(STORAGE_KEYS.PROFILE, this.profile);
            this.notify();
        }
    }

    getSettings() {
        return this.settings;
    }

    async updateSettings(updates) {
        try {
            const updatedSettings = await settingsAPI.update({ ...this.settings, ...updates });
            this.settings = updatedSettings;
            this.notify();
        } catch (error) {
            console.error('Failed to update settings via API:', error);
            this.settings = { ...this.settings, ...updates };
            this.save(STORAGE_KEYS.SETTINGS, this.settings);
            this.notify();
        }
    }

    async resetAllData() {
        try {
            const deletePromises = this.habits.map(habit => habitsAPI.delete(habit.id));
            await Promise.all(deletePromises);
            
            this.habits = [...defaultHabits];
            this.profile = {...defaultProfile};
            this.settings = {...defaultSettings};
            
            const createPromises = defaultHabits.map(habit => habitsAPI.create(habit));
            await Promise.all(createPromises);
            
            await profileAPI.update(this.profile);
            await settingsAPI.update(this.settings);
            
            await this.loadFromServer();
            this.notify();
        } catch (error) {
            console.error('Failed to reset data via API:', error);
            this.habits = [...defaultHabits];
            this.profile = {...defaultProfile};
            this.settings = {...defaultSettings};
            localStorage.removeItem(STORAGE_KEYS.HABITS);
            localStorage.removeItem(STORAGE_KEYS.PROFILE);
            localStorage.removeItem(STORAGE_KEYS.SETTINGS);
            this.notify();
        }
    }
}

export const store = new Store();


