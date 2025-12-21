import React from 'react';
import { useStore } from '../../context/StoreContext';
import styles from './HabitItem.module.css';

const categoryClasses = {
    health: styles.iconHealth,
    productivity: styles.iconProductivity,
    mindfulness: styles.iconMindfulness
};

function HabitItem({ habit, dragHandlers }) {
    const { toggleHabitCompletion, setEditingHabitId, setDeleteHabitId } = useStore();
    const progressPercent = Math.round((habit.currentProgress / habit.targetProgress) * 100);
    const categoryClass = categoryClasses[habit.category] || styles.iconHealth;

    const handleCheckboxChange = () => {
        toggleHabitCompletion(habit.id);
    };

    const handleEdit = () => {
        setEditingHabitId(habit.id);
        window.dispatchEvent(new CustomEvent('navigate', { detail: 'form' }));
    };

    const handleDelete = () => {
        setDeleteHabitId(habit.id);
    };

    const isDragging = dragHandlers && dragHandlers.draggingId === habit.id;

    return (
        <article
            className={`${styles.habitItem} ${habit.completedToday ? styles.completed : ''} ${isDragging ? styles.dragging : ''}`}
            draggable={!!dragHandlers}
            onDragStart={dragHandlers ? (e) => dragHandlers.handleDragStart(e, habit.id) : undefined}
            onDragEnd={dragHandlers ? dragHandlers.handleDragEnd : undefined}
            onDragOver={dragHandlers ? dragHandlers.handleDragOver : undefined}
            onDrop={dragHandlers ? (e) => dragHandlers.handleDrop(e, habit.id) : undefined}
        >
            <div className={styles.checkboxWrapper}>
                <input
                    type="checkbox"
                    id={`habit-${habit.id}`}
                    className={styles.checkbox}
                    checked={habit.completedToday}
                    onChange={handleCheckboxChange}
                />
                <label htmlFor={`habit-${habit.id}`} className={styles.checkboxLabel}></label>
            </div>

            <div className={`${styles.icon} ${categoryClass}`}>
                <img src={habit.icon} alt={habit.title} className={styles.iconImg} />
            </div>

            <div className={styles.content}>
                <h3 className={styles.title}>{habit.title}</h3>
                <p className={styles.category}>{habit.categoryName}</p>
                <div className={styles.progress}>
                    <div className={styles.progressBar}>
                        <div
                            className={styles.progressFill}
                            style={{ width: `${progressPercent}%` }}
                        ></div>
                    </div>
                    <span className={styles.progressText}>
                        {habit.currentProgress}/{habit.targetProgress} дней
                    </span>
                </div>
            </div>

            <button
                className={styles.edit}
                onClick={handleEdit}
                aria-label="Редактировать"
            >
                <img src="/icons/edit.svg" alt="Редактировать" className={styles.editIcon} />
            </button>

            <button
                className={styles.delete}
                onClick={handleDelete}
                aria-label="Удалить"
            >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" />
                </svg>
            </button>
        </article>
    );
}

export default HabitItem;

