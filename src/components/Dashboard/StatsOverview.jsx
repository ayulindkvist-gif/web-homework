import React from 'react';
import { useStore } from '../../context/StoreContext';
import styles from './StatsOverview.module.css';

function StatsOverview() {
    const { getStats } = useStore();
    const stats = getStats();

    return (
        <div className={styles.statsOverview}>
            <div className={styles.statCard}>
                <div className={styles.value}>{stats.completedToday}</div>
                <div className={styles.label}>Выполнено сегодня</div>
            </div>
            <div className={styles.statCard}>
                <div className={styles.value}>{stats.maxStreak}</div>
                <div className={styles.label}>Серия подряд</div>
            </div>
            <div className={styles.statCard}>
                <div className={styles.value}>{stats.activeHabits}</div>
                <div className={styles.label}>Активных привычек</div>
            </div>
        </div>
    );
}

export default StatsOverview;

