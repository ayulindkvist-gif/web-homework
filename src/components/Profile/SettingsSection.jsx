import React, { useState, useEffect } from 'react';
import styles from './SettingsSection.module.css';

function SettingsSection({ settings, updateSettings, profile }) {
    const [notificationPermission, setNotificationPermission] = useState('default');

    useEffect(() => {
        if ('Notification' in window) {
            setNotificationPermission(Notification.permission);
        }
    }, []);

    const handleSettingChange = async (key, value) => {
        if (key === 'pushNotifications' && value) {
            if ('Notification' in window) {
                const permission = await Notification.requestPermission();
                setNotificationPermission(permission);
                if (permission !== 'granted') {
                    return;
                }
            }
        }
        updateSettings({ [key]: value });
    };

    const handleTestNotification = async () => {
        if ('Notification' in window && Notification.permission === 'granted') {
            new Notification('Тестовое уведомление', {
                body: 'Уведомления работают корректно!',
                icon: '/icons/trophy.svg'
            });
        } else if ('Notification' in window) {
            const permission = await Notification.requestPermission();
            if (permission === 'granted') {
                new Notification('Тестовое уведомление', {
                    body: 'Уведомления работают корректно!',
                    icon: '/icons/trophy.svg'
                });
            }
        }
    };

    const notificationSettings = [
        { key: 'dailyReminders', label: 'Ежедневные напоминания' },
        { key: 'weeklyReport', label: 'Еженедельный отчёт' },
        { key: 'achievements', label: 'Достижения и рекорды' },
        { key: 'emailNotifications', label: 'Email уведомления' },
        { key: 'pushNotifications', label: 'Push уведомления' }
    ];

    const appSettings = [
        { key: 'autoComplete', label: 'Отмечать выполненные привычки автоматически' },
        { key: 'showPercent', label: 'Показывать прогресс в процентах' },
        { key: 'showMotivation', label: 'Показывать мотивационные сообщения' }
    ];

    const privacySettings = [
        { key: 'publicProfile', label: 'Профиль виден другим пользователям' },
        { key: 'publicStats', label: 'Показывать статистику публично' },
        { key: 'allowFriends', label: 'Позволять добавление в друзья' }
    ];

    return (
        <>
            <div className={styles.settingsSection}>
                <h2 className={styles.title}>Настройки уведомлений</h2>
                <p className={styles.description}>
                    Браузерные уведомления помогут не забыть о привычках
                </p>
                <div className={styles.group}>
                    {notificationSettings.map(setting => (
                        <label key={setting.key} className={styles.checkboxOption}>
                            <input
                                type="checkbox"
                                checked={settings[setting.key] || false}
                                onChange={(e) => handleSettingChange(setting.key, e.target.checked)}
                            />
                            <span className={styles.checkboxLabel}>{setting.label}</span>
                        </label>
                    ))}
                </div>
                <button
                    type="button"
                    className={styles.btnSecondary}
                    onClick={handleTestNotification}
                >
                    Проверить уведомления
                </button>
            </div>

            <div className={styles.settingsSection}>
                <h2 className={styles.title}>Настройки приложения</h2>
                <div className={styles.group}>
                    {appSettings.map(setting => (
                        <label key={setting.key} className={styles.checkboxOption}>
                            <input
                                type="checkbox"
                                checked={settings[setting.key] || false}
                                onChange={(e) => handleSettingChange(setting.key, e.target.checked)}
                            />
                            <span className={styles.checkboxLabel}>{setting.label}</span>
                        </label>
                    ))}
                </div>
            </div>

            <div className={styles.settingsSection}>
                <h2 className={styles.title}>Конфиденциальность</h2>
                <div className={styles.group}>
                    {privacySettings.map(setting => (
                        <label key={setting.key} className={styles.checkboxOption}>
                            <input
                                type="checkbox"
                                checked={settings[setting.key] || false}
                                onChange={(e) => handleSettingChange(setting.key, e.target.checked)}
                            />
                            <span className={styles.checkboxLabel}>{setting.label}</span>
                        </label>
                    ))}
                </div>
            </div>

            <div className={styles.settingsSection}>
                <h2 className={styles.title}>Статистика аккаунта</h2>
                <div className={styles.accountStats}>
                    <div className={styles.accountStatItem}>
                        <span className={styles.accountStatLabel}>Дата регистрации</span>
                        <span className={styles.accountStatValue}>{profile.registrationDate}</span>
                    </div>
                    <div className={styles.accountStatItem}>
                        <span className={styles.accountStatLabel}>Всего дней активности</span>
                        <span className={styles.accountStatValue}>{profile.activeDays} дней</span>
                    </div>
                    <div className={styles.accountStatItem}>
                        <span className={styles.accountStatLabel}>Уровень</span>
                        <span className={styles.accountStatValue}>
                            {profile.level} <img src="/icons/trophy.svg" alt="Трофей" className={styles.trophy} />
                        </span>
                    </div>
                </div>
            </div>

            <footer className={styles.footer}>
                <h3 className={styles.footerTitle}>О приложении</h3>
                <p className={styles.footerText}>
                    Habit Tracker v1.0 — простое и удобное приложение для отслеживания привычек.
                    Помогает формировать полезные привычки и достигать личных целей.
                </p>
                <div className={styles.footerLinks}>
                    <a href="#" className={styles.footerLink}>Помощь</a>
                    <span className={styles.footerDivider}>•</span>
                    <a href="#" className={styles.footerLink}>Пользовательское соглашение</a>
                    <span className={styles.footerDivider}>•</span>
                    <a href="#" className={styles.footerLink}>Политика конфиденциальности</a>
                </div>
                <p className={styles.footerCopyright}>
                    © 2024 Habit Tracker. Все права защищены.
                </p>
            </footer>
        </>
    );
}

export default SettingsSection;

