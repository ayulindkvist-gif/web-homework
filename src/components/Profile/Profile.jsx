import React, { useState, useEffect } from 'react';
import { useStore } from '../../context/StoreContext';
import SettingsSection from './SettingsSection';
import styles from './Profile.module.css';

function Profile() {
    const { profile, settings, updateProfile, updateSettings, resetAllData } = useStore();
    const [formData, setFormData] = useState({
        name: profile.name,
        email: profile.email,
        phone: profile.phone,
        motto: profile.motto,
        goal: profile.goal
    });

    useEffect(() => {
        setFormData({
            name: profile.name,
            email: profile.email,
            phone: profile.phone,
            motto: profile.motto,
            goal: profile.goal
        });
    }, [profile]);

    const handleChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handlePhoneChange = (e) => {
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
            handleChange('phone', formatted);
        } else {
            handleChange('phone', '');
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.name.trim() || !formData.email.trim() || !formData.email.includes('@')) {
            return;
        }
        updateProfile(formData);
    };

    const handleReset = () => {
        if (window.confirm('Вы уверены? Все данные будут сброшены к начальным значениям.')) {
            resetAllData();
        }
    };

    return (
        <section className={styles.screen}>
            <header className={styles.header}>
                <div>
                    <h1 className={styles.title}>Профиль</h1>
                    <p className={styles.subtitle}>Настройки аккаунта и приложения</p>
                </div>
            </header>

            <form className={styles.form} onSubmit={handleSubmit}>
                <div className={styles.formGroup}>
                    <div className={styles.avatarWrapper}>
                        <div className={styles.avatar}>
                            <img src="/icons/user.svg" alt="Пользователь" className={styles.avatarIcon} />
                        </div>
                        <button type="button" className={styles.avatarEditBtn} title="Изменить фото">
                            <img src="/icons/camera.svg" alt="Камера" className={styles.avatarEditIcon} />
                        </button>
                    </div>
                </div>

                <div className={styles.formGroup}>
                    <label htmlFor="profile-name" className={styles.label}>
                        Имя пользователя *
                    </label>
                    <input
                        type="text"
                        id="profile-name"
                        className={styles.input}
                        value={formData.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        required
                    />
                </div>

                <div className={styles.formGroup}>
                    <label htmlFor="profile-email" className={styles.label}>
                        Email *
                    </label>
                    <input
                        type="email"
                        id="profile-email"
                        className={styles.input}
                        value={formData.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        required
                    />
                </div>

                <div className={styles.formGroup}>
                    <label htmlFor="profile-phone" className={styles.label}>
                        Телефон
                    </label>
                    <input
                        type="tel"
                        id="profile-phone"
                        className={styles.input}
                        value={formData.phone}
                        onChange={handlePhoneChange}
                        placeholder="+7 (___) ___-__-__"
                    />
                </div>

                <div className={styles.formGroup}>
                    <label htmlFor="profile-motto" className={styles.label}>
                        Мотивационная подпись
                    </label>
                    <textarea
                        id="profile-motto"
                        className={styles.textarea}
                        rows="2"
                        placeholder="Ваше вдохновляющее сообщение..."
                        value={formData.motto}
                        onChange={(e) => handleChange('motto', e.target.value)}
                    />
                </div>

                <div className={styles.formGroup}>
                    <label htmlFor="profile-goal" className={styles.label}>
                        Главная цель
                    </label>
                    <input
                        type="text"
                        id="profile-goal"
                        className={styles.input}
                        placeholder="Например: Быть здоровым и продуктивным"
                        value={formData.goal}
                        onChange={(e) => handleChange('goal', e.target.value)}
                    />
                </div>

                <div className={styles.formActions}>
                    <button type="submit" className={styles.btnPrimary}>
                        Сохранить изменения
                    </button>
                    <button type="button" className={styles.btnDanger} onClick={handleReset}>
                        Сбросить все данные
                    </button>
                </div>
            </form>

            <SettingsSection settings={settings} updateSettings={updateSettings} profile={profile} />
        </section>
    );
}

export default Profile;

