import { store } from './store.js';
import { createIconElement } from './icons.js';
import { testNotification, notificationService } from './notifications.js';

function populateProfileForm() {
    const profile = store.getProfile();
    const form = document.querySelector('.profile-form');
    if (!form) return;

    updateAvatar(profile.avatar);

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

function updateAvatar(avatarData) {
    const avatarContainer = document.querySelector('.avatar');
    if (!avatarContainer) return;

    avatarContainer.innerHTML = '';

    if (avatarData) {
        const img = document.createElement('img');
        img.src = avatarData;
        img.alt = 'Аватар пользователя';
        avatarContainer.appendChild(img);
    } else {
        const iconElement = createIconElement('icons/user.svg', 'icon');
        if (iconElement) {
            iconElement.setAttribute('width', '4rem');
            iconElement.setAttribute('height', '4rem');
            avatarContainer.appendChild(iconElement);
        } else {
            const img = document.createElement('img');
            img.src = 'icons/user.svg';
            img.alt = 'Пользователь';
            img.className = 'icon';
            avatarContainer.appendChild(img);
        }
    }
}

function createFileInput() {
    let fileInput = document.getElementById('avatar-file-input');
    if (!fileInput) {
        fileInput = document.createElement('input');
        fileInput.type = 'file';
        fileInput.id = 'avatar-file-input';
        fileInput.accept = 'image/*';
        fileInput.style.display = 'none';
        document.body.appendChild(fileInput);
    }
    return fileInput;
}

async function handleAvatarUpload(file) {
    return new Promise((resolve, reject) => {
        const maxSize = 5 * 1024 * 1024;
        if (file.size > maxSize) {
            reject(new Error('Размер файла не должен превышать 5MB'));
            return;
        }

        if (!file.type.startsWith('image/')) {
            reject(new Error('Выберите изображение'));
            return;
        }

        const reader = new FileReader();
        
        reader.onload = (e) => {
            const base64String = e.target.result;
            resolve(base64String);
        };
        
        reader.onerror = () => {
            reject(new Error('Ошибка при чтении файла'));
        };
        
        reader.readAsDataURL(file);
    });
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

    profileForm.addEventListener('submit', async (e) => {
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

        const currentProfile = store.getProfile();
        const profileData = {
            ...currentProfile,
            name: nameInput.value,
            email: emailInput.value,
            phone: phoneInput ? phoneInput.value : '',
            motto: mottoInput ? mottoInput.value : '',
            goal: goalInput ? goalInput.value : ''
        };

        await store.updateProfile(profileData);
        showNotification('Профиль сохранён');
    });

    const resetBtn = profileForm.querySelector('.btn--danger');
    if (resetBtn) {
        resetBtn.addEventListener('click', async () => {
            if (confirm('Вы уверены? Все данные будут сброшены к начальным значениям.')) {
                await store.resetAllData();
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
                
                await store.updateSettings({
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

    async function removeAvatar() {
        try {
            await store.updateProfile({ avatar: null });
            updateAvatar(null);
            showNotification('Фото удалено');
        } catch (error) {
            console.error('Error removing avatar:', error);
            showNotification('Ошибка при удалении фото');
        }
    }

    const avatarEditBtn = profileForm.querySelector('.avatar-edit-btn');
    const avatarElement = profileForm.querySelector('.avatar');
    
    if (avatarEditBtn) {
        const fileInput = createFileInput();
        
        avatarEditBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            fileInput.click();
        });

        fileInput.addEventListener('change', async (e) => {
            const file = e.target.files[0];
            if (!file) return;

            try {
                showNotification('Загрузка изображения...');
                const avatarData = await handleAvatarUpload(file);
                
                await store.updateProfile({ avatar: avatarData });
                
                updateAvatar(avatarData);
                
                showNotification('Фото успешно загружено!');
            } catch (error) {
                console.error('Error uploading avatar:', error);
                showNotification(error.message || 'Ошибка при загрузке фото');
            } finally {
                fileInput.value = '';
            }
        });
    }

    if (avatarElement) {
        let longPressTimer = null;
        
        avatarElement.addEventListener('contextmenu', (e) => {
            e.preventDefault();
            const profile = store.getProfile();
            if (profile.avatar) {
                if (confirm('Удалить фото профиля?')) {
                    removeAvatar();
                }
            }
        });

        avatarElement.addEventListener('touchstart', (e) => {
            const profile = store.getProfile();
            if (!profile.avatar) return;
            
            longPressTimer = setTimeout(() => {
                if (confirm('Удалить фото профиля?')) {
                    removeAvatar();
                }
                longPressTimer = null;
            }, 800);
        });

        avatarElement.addEventListener('touchend', () => {
            if (longPressTimer) {
                clearTimeout(longPressTimer);
                longPressTimer = null;
            }
        });

        avatarElement.addEventListener('touchmove', () => {
            if (longPressTimer) {
                clearTimeout(longPressTimer);
                longPressTimer = null;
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

