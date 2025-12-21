import { useRef, useState } from 'react';

export function useDragDrop(onReorder) {
    const draggedIdRef = useRef(null);
    const [draggingId, setDraggingId] = useState(null);

    const handleDragStart = (e, habitId) => {
        draggedIdRef.current = habitId;
        setDraggingId(habitId);
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', habitId.toString());
    };

    const handleDragEnd = (e) => {
        setDraggingId(null);
        draggedIdRef.current = null;
    };

    const handleDragOver = (e) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
    };

    const handleDrop = (e, targetHabitId) => {
        e.preventDefault();
        const draggedId = draggedIdRef.current;
        
        if (!draggedId || draggedId === targetHabitId) {
            return;
        }

        const rect = e.currentTarget.getBoundingClientRect();
        const midY = rect.top + rect.height / 2;
        const insertBefore = e.clientY < midY;

        if (onReorder) {
            onReorder(draggedId, targetHabitId, insertBefore);
        }
    };

    return {
        handleDragStart,
        handleDragEnd,
        handleDragOver,
        handleDrop,
        draggingId
    };
}

