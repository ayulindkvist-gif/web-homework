import React from 'react';
import styles from './IconSelector.module.css';

const icons = [
    { path: '/icons/dumbbell.svg', title: 'Спорт' },
    { path: '/icons/book-open.svg', title: 'Чтение' },
    { path: '/icons/leaf.svg', title: 'Медитация' },
    { path: '/icons/utensils.svg', title: 'Питание' },
    { path: '/icons/tint.svg', title: 'Вода' },
    { path: '/icons/bullseye.svg', title: 'Цель' },
    { path: '/icons/trophy.svg', title: 'Достижение' },
    { path: '/icons/home.svg', title: 'Дом' }
];

function IconSelector({ selectedIcon, onSelect }) {
    return (
        <div className={styles.iconSelector}>
            <div className={styles.grid}>
                {icons.map(icon => (
                    <label
                        key={icon.path}
                        className={`${styles.item} ${selectedIcon === icon.path ? styles.selected : ''}`}
                    >
                        <input
                            type="radio"
                            name="habit-icon"
                            value={icon.path}
                            checked={selectedIcon === icon.path}
                            onChange={() => onSelect(icon.path)}
                            className={styles.input}
                        />
                        <img
                            src={icon.path}
                            alt={icon.title}
                            className={styles.icon}
                            title={icon.title}
                        />
                    </label>
                ))}
            </div>
        </div>
    );
}

export default IconSelector;

