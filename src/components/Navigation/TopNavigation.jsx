import React from 'react';
import styles from './TopNavigation.module.css';

function TopNavigation({ activeScreen, setActiveScreen }) {
    return (
        <nav className={styles.topNavigation}>
            <div className={styles.container}>
                <button 
                    className={styles.logo}
                    onClick={() => setActiveScreen('dashboard')}
                >
                    Habit Tracker
                </button>
                <div className={styles.links}>
                    <button
                        className={`${styles.link} ${activeScreen === 'dashboard' ? styles.active : ''}`}
                        onClick={() => setActiveScreen('dashboard')}
                    >
                        Главная
                    </button>
                    <button
                        className={`${styles.link} ${activeScreen === 'profile' ? styles.active : ''}`}
                        onClick={() => setActiveScreen('profile')}
                    >
                        Профиль
                    </button>
                </div>
                <button
                    className={styles.addBtn}
                    onClick={() => setActiveScreen('form')}
                >
                    <img src="/icons/plus-circle.svg" alt="Добавить" className={styles.icon} />
                    <span>Добавить</span>
                </button>
            </div>
        </nav>
    );
}

export default TopNavigation;

