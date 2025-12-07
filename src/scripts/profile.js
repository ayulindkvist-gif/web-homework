import { store } from './store.js';
import { createIconElement } from './icons.js';
import { testNotification, notificationService } from './notifications.js';

function populateProfileForm() {
    const profile = store.getProfile();
    const form = document.querySelector('.profile-form');
    if (!form) return;

    const nameInput = form.querySelector('#profile-name');
    if (nameInput) nameInput.value = profile.name;

    const emailInput = form.querySelector('#profile-email');
    if (emailInput) emailInput.value = profile.email;

    const phoneInput = form.querySelector('#profile-phone');
    if (phoneInput) phoneInput.value = profile.phone;

    const mottoInput = form.querySelector('#profile-motto');
    if (mottoInput) mottoInput.value = profile.motto;

    const goalInput = form.querySelector('#profile-goal');
    if (goalInput) goalInput.value = profile.goal;

    updateAccountStats();
}

function updateAccountStats() {
    const profile = store.getProfile();
    const stats = store.getStats();

    const statValues = document.querySelectorAll('.account-stat-value');
    if (statValues.length >= 3) {
        statValues[0].textContent = profile.registrationDate;
        statValues[1].textContent = `${profile.activeDays} дней`;
        const trophyIcon = createIconElement('icons/trophy.svg', 'account-stat-trophy icon');
        statValues[2].textContent = profile.level;
        if (trophyIcon) {
            statValues[2].appendChild(document.createTextNode(' '));
            statValues[2].appendChild(trophyIcon);
        }
    }
}

function populateSettings() {
    const settings = store.getSettings();
    const settingsSection = document.querySelectorAll('.settings-section');

    const settingsMap = [
        ['dailyReminders', 'weeklyReport', 'achievements', 'emailNotifications', 'pushNotifications'],
        ['autoComplete', 'showPercent', 'showMotivation'],
        ['publicProfile', 'publicStats', 'allowFriends']
    ];

    settingsSection.forEach((section, sectionIndex) => {
        if (sectionIndex >= settingsMap.length) return;

        const checkboxes = section.querySelectorAll('input[type="checkbox"]');
        checkboxes.forEach((checkbox, checkboxIndex) => {
            const settingKey = settingsMap[sectionIndex][checkboxIndex];
            if (settingKey && settings[settingKey] !== undefined) {
                checkbox.checked = settings[settingKey];
                checkbox.dataset.setting = settingKey;
            }
        });
    });
}

export function initProfile() {
    const profileForm = document.querySelector('.profile-form');
    if (!profileForm) return;

    profileForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const nameInput = profileForm.querySelector('#profile-name');
        const emailInput = profileForm.querySelector('#profile-email');

        if (!nameInput.value.trim()) {
            nameInput.focus();
            return;
        }

        if (!emailInput.value.trim() || !emailInput.value.includes('@')) {
            emailInput.focus();
            return;
        }

        const phoneInput = profileForm.querySelector('#profile-phone');
        const mottoInput = profileForm.querySelector('#profile-motto');
        const goalInput = profileForm.querySelector('#profile-goal');

        const profileData = {
            name: nameInput.value,
            email: emailInput.value,
            phone: phoneInput ? phoneInput.value : '',
            motto: mottoInput ? mottoInput.value : '',
            goal: goalInput ? goalInput.value : ''
        };

        store.updateProfile(profileData);
        showNotification('Профиль сохранён');
    });

    const resetBtn = profileForm.querySelector('.btn--danger');
    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            if (confirm('Вы уверены? Все данные будут сброшены к начальным значениям.')) {
                store.resetAllData();
                populateProfileForm();
                populateSettings();
                showNotification('Все данные сброшены');
            }
        });
    }

    const settingsSections = document.querySelectorAll('.settings-section .settings-group');
    settingsSections.forEach(group => {
        group.addEventListener('change', async (e) => {
            if (e.target.type === 'checkbox' && e.target.dataset.setting) {
                const setting = e.target.dataset.setting;
                
                if (setting === 'pushNotifications' && e.target.checked) {
                    const permission = await notificationService.requestPermission();
                    if (permission !== 'granted') {
                        e.target.checked = false;
                        showNotification('Разрешите уведомления в настройках браузера');
                        return;
                    }
                }
                
                store.updateSettings({
                    [setting]: e.target.checked
                });

                if (setting === 'pushNotifications' && e.target.checked) {
                    await testNotification();
                }
            }
        });
    });

    const phoneInput = profileForm.querySelector('#profile-phone');
    if (phoneInput) {
        phoneInput.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length > 0) {
                if (value[0] === '7' || value[0] === '8') {
                    value = value.substring(1);
                }
                let formatted = '+7';
                if (value.length > 0) formatted += ' (' + value.substring(0, 3);
                if (value.length >= 3) formatted += ') ' + value.substring(3, 6);
                if (value.length >= 6) formatted += '-' + value.substring(6, 8);
                if (value.length >= 8) formatted += '-' + value.substring(8, 10);
                e.target.value = formatted;
            }
        });
    }

    const testNotificationBtn = document.getElementById('test-notification-btn');
    if (testNotificationBtn) {
        testNotificationBtn.addEventListener('click', async () => {
            const permission = await notificationService.requestPermission();
            if (permission === 'granted') {
                await testNotification();
                showNotification('Уведомление отправлено!');
            } else {
                showNotification('Разрешите уведомления в настройках браузера');
            }
        });
    }

    store.subscribe(() => {
        populateProfileForm();
        populateSettings();
    });

    populateProfileForm();
    populateSettings();
}

function showNotification(message) {
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();

    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        bottom: 100px;
        left: 50%;
        transform: translateX(-50%);
        background: var(--color-primary);
        color: white;
        padding: 12px 24px;
        border-radius: 8px;
        font-weight: 500;
        z-index: 1000;
        animation: slideUp 0.3s ease;
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transition = 'opacity 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

