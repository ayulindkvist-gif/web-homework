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
        this.habits = this.load(STORAGE_KEYS.HABITS) || [...defaultHabits];
        this.profile = this.load(STORAGE_KEYS.PROFILE) || {...defaultProfile};
        this.settings = this.load(STORAGE_KEYS.SETTINGS) || {...defaultSettings};
        this.listeners = [];
        this.editingHabitId = null;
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

    addHabit(habit) {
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

    updateHabit(id, updates) {
        const index = this.habits.findIndex(h => h.id === id);
        if (index !== -1) {
            this.habits[index] = { ...this.habits[index], ...updates };
            this.save(STORAGE_KEYS.HABITS, this.habits);
            this.notify();
        }
    }

    deleteHabit(id) {
        this.habits = this.habits.filter(h => h.id !== id);
        this.save(STORAGE_KEYS.HABITS, this.habits);
        this.notify();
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

    toggleHabitCompletion(id) {
        const habit = this.getHabitById(id);
        if (habit) {
            const wasCompleted = habit.completedToday;
            habit.completedToday = !wasCompleted;
            if (!wasCompleted && habit.currentProgress < habit.targetProgress) {
                habit.currentProgress++;
            }
            this.save(STORAGE_KEYS.HABITS, this.habits);
            this.notify();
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

    updateProfile(updates) {
        this.profile = { ...this.profile, ...updates };
        this.save(STORAGE_KEYS.PROFILE, this.profile);
        this.notify();
    }

    getSettings() {
        return this.settings;
    }

    updateSettings(updates) {
        this.settings = { ...this.settings, ...updates };
        this.save(STORAGE_KEYS.SETTINGS, this.settings);
        this.notify();
    }

    resetAllData() {
        this.habits = [...defaultHabits];
        this.profile = {...defaultProfile};
        this.settings = {...defaultSettings};
        localStorage.removeItem(STORAGE_KEYS.HABITS);
        localStorage.removeItem(STORAGE_KEYS.PROFILE);
        localStorage.removeItem(STORAGE_KEYS.SETTINGS);
        this.notify();
    }
}

export const store = new Store();


