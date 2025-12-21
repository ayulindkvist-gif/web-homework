import React from 'react';
import styles from './BottomNavigation.module.css';

function BottomNavigation({ activeScreen, setActiveScreen }) {
    return (
        <nav className={styles.bottomNavigation}>
            <div className={styles.container}>
                <button
                    className={`${styles.link} ${activeScreen === 'dashboard' ? styles.active : ''}`}
                    onClick={() => setActiveScreen('dashboard')}
                >
                    <img src="/icons/home.svg" alt="Главная" className={styles.icon} />
                    <span className={styles.label}>Главная</span>
                </button>
                <button
                    className={`${styles.link} ${activeScreen === 'form' ? styles.active : ''}`}
                    onClick={() => setActiveScreen('form')}
                >
                    <img src="/icons/plus-circle.svg" alt="Добавить" className={styles.icon} />
                    <span className={styles.label}>Добавить</span>
                </button>
                <button
                    className={`${styles.link} ${activeScreen === 'profile' ? styles.active : ''}`}
                    onClick={() => setActiveScreen('profile')}
                >
                    <img src="/icons/user.svg" alt="Профиль" className={styles.icon} />
                    <span className={styles.label}>Профиль</span>
                </button>
            </div>
        </nav>
    );
}

export default BottomNavigation;

