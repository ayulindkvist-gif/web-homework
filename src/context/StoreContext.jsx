import React, { createContext, useContext, useState, useEffect } from 'react';

const STORAGE_KEYS = {
    HABITS: 'habitTracker_habits',
    PROFILE: 'habitTracker_profile',
    SETTINGS: 'habitTracker_settings'
};

const defaultHabits = [
    {
        id: 1,
        title: 'Утренняя зарядка',
        icon: '/icons/dumbbell.svg',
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
        icon: '/icons/book-open.svg',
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
        icon: '/icons/leaf.svg',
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
        icon: '/icons/utensils.svg',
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
        icon: '/icons/tint.svg',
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
        icon: '/icons/bullseye.svg',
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

const StoreContext = createContext();

export function StoreProvider({ children }) {
    const [habits, setHabits] = useState(() => {
        const stored = localStorage.getItem(STORAGE_KEYS.HABITS);
        return stored ? JSON.parse(stored) : [...defaultHabits];
    });

    const [profile, setProfile] = useState(() => {
        const stored = localStorage.getItem(STORAGE_KEYS.PROFILE);
        return stored ? JSON.parse(stored) : { ...defaultProfile };
    });

    const [settings, setSettings] = useState(() => {
        const stored = localStorage.getItem(STORAGE_KEYS.SETTINGS);
        return stored ? JSON.parse(stored) : { ...defaultSettings };
    });

    const [editingHabitId, setEditingHabitId] = useState(null);
    const [deleteHabitId, setDeleteHabitId] = useState(null);

    useEffect(() => {
        localStorage.setItem(STORAGE_KEYS.HABITS, JSON.stringify(habits));
    }, [habits]);

    useEffect(() => {
        localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(profile));
    }, [profile]);

    useEffect(() => {
        localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
    }, [settings]);

    const addHabit = (habit) => {
        const newHabit = {
            ...habit,
            id: Date.now() + Math.floor(Math.random() * 1000),
            completedToday: false,
            currentProgress: 0,
            targetProgress: 20
        };
        setHabits(prev => [...prev, newHabit]);
        return newHabit;
    };

    const updateHabit = (id, updates) => {
        setHabits(prev => prev.map(h => h.id === id ? { ...h, ...updates } : h));
    };

    const deleteHabit = (id) => {
        setHabits(prev => prev.filter(h => h.id !== id));
    };

    const reorderHabits = (draggedId, targetId, insertBefore) => {
        setHabits(prev => {
            const draggedIndex = prev.findIndex(h => h.id === draggedId);
            const targetIndex = prev.findIndex(h => h.id === targetId);

            if (draggedIndex === -1 || targetIndex === -1) return prev;

            const newHabits = [...prev];
            const [draggedHabit] = newHabits.splice(draggedIndex, 1);
            
            let newIndex = newHabits.findIndex(h => h.id === targetId);
            if (!insertBefore) {
                newIndex++;
            }
            
            newHabits.splice(newIndex, 0, draggedHabit);
            return newHabits;
        });
    };

    const toggleHabitCompletion = (id) => {
        setHabits(prev => prev.map(habit => {
            if (habit.id === id) {
                const wasCompleted = habit.completedToday;
                const newCompleted = !wasCompleted;
                return {
                    ...habit,
                    completedToday: newCompleted,
                    currentProgress: !wasCompleted && habit.currentProgress < habit.targetProgress
                        ? habit.currentProgress + 1
                        : habit.currentProgress
                };
            }
            return habit;
        }));
    };

    const getStats = () => {
        const completedToday = habits.filter(h => h.completedToday).length;
        const maxStreak = habits.length > 0 
            ? Math.max(...habits.map(h => h.currentProgress)) 
            : 0;
        const activeHabits = habits.length;
        return { completedToday, maxStreak, activeHabits };
    };

    const updateProfile = (updates) => {
        setProfile(prev => ({ ...prev, ...updates }));
    };

    const updateSettings = (updates) => {
        setSettings(prev => ({ ...prev, ...updates }));
    };

    const resetAllData = () => {
        setHabits([...defaultHabits]);
        setProfile({ ...defaultProfile });
        setSettings({ ...defaultSettings });
        localStorage.removeItem(STORAGE_KEYS.HABITS);
        localStorage.removeItem(STORAGE_KEYS.PROFILE);
        localStorage.removeItem(STORAGE_KEYS.SETTINGS);
    };

    const value = {
        habits,
        profile,
        settings,
        editingHabitId,
        setEditingHabitId,
        deleteHabitId,
        setDeleteHabitId,
        addHabit,
        updateHabit,
        deleteHabit,
        reorderHabits,
        toggleHabitCompletion,
        getStats,
        getHabitById: (id) => habits.find(h => h.id === id),
        updateProfile,
        updateSettings,
        resetAllData
    };

    return (
        <StoreContext.Provider value={value}>
            {children}
        </StoreContext.Provider>
    );
}

export function useStore() {
    const context = useContext(StoreContext);
    if (!context) {
        throw new Error('useStore must be used within StoreProvider');
    }
    return context;
}

