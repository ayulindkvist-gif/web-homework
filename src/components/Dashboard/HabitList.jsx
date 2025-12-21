import React, { useRef } from 'react';
import { useStore } from '../../context/StoreContext';
import { useDragDrop } from '../../hooks/useDragDrop';
import HabitItem from './HabitItem';
import styles from './HabitList.module.css';

function HabitList({ filter }) {
    const { habits, reorderHabits } = useStore();
    const containerRef = useRef(null);

    const dragHandlers = useDragDrop((draggedId, targetId, insertBefore) => {
        reorderHabits(draggedId, targetId, insertBefore);
    });

    let filteredHabits = habits;

    if (filter === 'active') {
        filteredHabits = habits.filter(h => !h.completedToday);
    } else if (filter === 'completed') {
        filteredHabits = habits.filter(h => h.completedToday);
    }

    return (
        <div className={styles.habitList} ref={containerRef}>
            {filteredHabits.length === 0 ? (
                <div className={styles.empty}>
                    <p>Нет привычек для отображения</p>
                </div>
            ) : (
                filteredHabits.map(habit => (
                    <HabitItem key={habit.id} habit={habit} dragHandlers={dragHandlers} />
                ))
            )}
        </div>
    );
}

export default HabitList;

