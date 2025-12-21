import React from 'react';
import styles from './Filters.module.css';

function Filters({ filter, setFilter }) {
    return (
        <div className={styles.filters}>
            <h2 className={styles.title}>Фильтры</h2>
            <div className={styles.group}>
                <label className={styles.filterRadio}>
                    <input
                        type="radio"
                        name="filter"
                        value="all"
                        checked={filter === 'all'}
                        onChange={(e) => setFilter(e.target.value)}
                    />
                    <span className={styles.label}>Все</span>
                </label>
                <label className={styles.filterRadio}>
                    <input
                        type="radio"
                        name="filter"
                        value="active"
                        checked={filter === 'active'}
                        onChange={(e) => setFilter(e.target.value)}
                    />
                    <span className={styles.label}>Активные</span>
                </label>
                <label className={styles.filterRadio}>
                    <input
                        type="radio"
                        name="filter"
                        value="completed"
                        checked={filter === 'completed'}
                        onChange={(e) => setFilter(e.target.value)}
                    />
                    <span className={styles.label}>Выполненные</span>
                </label>
            </div>
            <p className={styles.hint}>Перетаскивайте привычки для изменения порядка</p>
        </div>
    );
}

export default Filters;

