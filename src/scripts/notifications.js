import { store } from './store.js';

class NotificationService {
    constructor() {
        this.isSupported = 'Notification' in window;
        this.permission = this.isSupported ? Notification.permission : 'denied';
        this.reminderIntervals = new Map();
    }

    checkSupport() {
        if (!this.isSupported) {
            console.warn('Notification API не поддерживается в этом браузере');
            return false;
        }
        return true;
    }

    async requestPermission() {
        if (!this.checkSupport()) {
            return 'denied';
        }

        if (this.permission === 'granted') {
            return 'granted';
        }

        try {
            this.permission = await Notification.requestPermission();
            return this.permission;
        } catch (error) {
            console.error('Ошибка при запросе разрешения на уведомления:', error);
            return 'denied';
        }
    }

    getPermissionStatus() {
        if (!this.isSupported) {
            return 'unsupported';
        }
        return Notification.permission;
    }

    async sendNotification(title, options = {}) {
        if (!this.checkSupport()) {
            return null;
        }

        if (Notification.permission !== 'granted') {
            const permission = await this.requestPermission();
            if (permission !== 'granted') {
                console.warn('Разрешение на уведомления не получено');
                return null;
            }
        }

        try {
            const defaultOptions = {
                icon: '/icons/trophy.svg',
                badge: '/icons/trophy.svg',
                tag: options.tag || `habit-tracker-${Date.now()}`,
                requireInteraction: false,
                silent: false,
                ...options
            };

            const notification = new Notification(title, defaultOptions);

            notification.onclick = () => {
                window.focus();
                notification.close();
                if (options.onClick) {
                    options.onClick();
                }
            };

            notification.onerror = (error) => {
                console.error('Ошибка уведомления:', error);
            };

            return notification;
        } catch (error) {
            console.error('Ошибка при отправке уведомления:', error);
            return null;
        }
    }

    async sendHabitReminder(habit) {
        const settings = store.getSettings();
        
        if (!settings.pushNotifications) {
            return null;
        }

        return this.sendNotification(`Напоминание: ${habit.title}`, {
            body: habit.note || 'Пора выполнить привычку!',
            tag: `habit-${habit.id}-${Date.now()}`,
            data: { habitId: habit.id },
            onClick: () => {
                document.getElementById('screen-dashboard').checked = true;
            }
        });
    }

    async sendCompletionNotification(habit) {
        const settings = store.getSettings();
        
        if (!settings.pushNotifications) {
            return null;
        }

        const messages = [
            'Отлично! Продолжай в том же духе!',
            'Молодец! Ещё один шаг к цели!',
            'Супер! Привычка выполнена!',
            'Прекрасная работа!'
        ];
        const randomMessage = messages[Math.floor(Math.random() * messages.length)];

        return this.sendNotification(`✓ ${habit.title}`, {
            body: randomMessage,
            tag: `habit-complete-${habit.id}-${Date.now()}`
        });
    }

    async sendStreakNotification(streak) {
        const settings = store.getSettings();
        
        if (!settings.achievements || !settings.pushNotifications) {
            return null;
        }

        return this.sendNotification('Новый рекорд серии!', {
            body: `Вы достигли серии в ${streak} дней! Продолжайте!`,
            tag: `streak-notification-${Date.now()}`
        });
    }

    async sendDailyReminder() {
        const settings = store.getSettings();
        
        if (!settings.dailyReminders || !settings.pushNotifications) {
            return null;
        }

        const habits = store.getHabits();
        const incompleteHabits = habits.filter(h => !h.completedToday && h.reminder);
        
        if (incompleteHabits.length === 0) {
            return this.sendNotification('Habit Tracker', {
                body: 'Все привычки на сегодня выполнены!',
                tag: 'daily-reminder'
            });
        }

        return this.sendNotification('Habit Tracker', {
            body: `У вас ${incompleteHabits.length} невыполненных привычек на сегодня`,
            tag: 'daily-reminder'
        });
    }

    startPeriodicReminders(intervalMinutes = 60) {
        this.stopPeriodicReminders();
        
        const intervalId = setInterval(() => {
            const settings = store.getSettings();
            if (settings.dailyReminders && settings.pushNotifications) {
                this.sendDailyReminder();
            }
        }, intervalMinutes * 60 * 1000);

        this.reminderIntervals.set('daily', intervalId);
    }

    stopPeriodicReminders() {
        this.reminderIntervals.forEach((intervalId) => {
            clearInterval(intervalId);
        });
        this.reminderIntervals.clear();
    }

    getStatusMessage() {
        if (!this.isSupported) {
            return {
                status: 'unsupported',
                message: 'Уведомления не поддерживаются в этом браузере'
            };
        }

        switch (Notification.permission) {
            case 'granted':
                return {
                    status: 'granted',
                    message: 'Уведомления включены'
                };
            case 'denied':
                return {
                    status: 'denied',
                    message: 'Уведомления заблокированы. Разрешите их в настройках браузера'
                };
            default:
                return {
                    status: 'default',
                    message: 'Нажмите, чтобы включить уведомления'
                };
        }
    }
}

export const notificationService = new NotificationService();

export function initNotifications() {
    const settings = store.getSettings();
    if (settings.pushNotifications && notificationService.getPermissionStatus() === 'granted') {
        notificationService.startPeriodicReminders();
    }
}

export async function notifyHabitCompleted(habit) {
    return notificationService.sendCompletionNotification(habit);
}

export async function testNotification() {
    return notificationService.sendNotification('Тестовое уведомление', {
        body: 'Уведомления работают корректно!',
        tag: `test-${Date.now()}`
    });
}



