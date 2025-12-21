import React from 'react';
import { useStore } from '../../context/StoreContext';
import styles from './DeleteModal.module.css';

function DeleteModal() {
    const { deleteHabitId, setDeleteHabitId, deleteHabit } = useStore();
    const isOpen = deleteHabitId !== null;

    const handleCancel = () => {
        setDeleteHabitId(null);
    };

    const handleConfirm = () => {
        if (deleteHabitId) {
            deleteHabit(deleteHabitId);
            setDeleteHabitId(null);
        }
    };

    if (!isOpen) return null;

    return (
        <div className={styles.overlay} onClick={handleCancel}>
            <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
                <div className={styles.header}>
                    <h2 className={styles.title}>Удалить привычку?</h2>
                </div>
                <div className={styles.body}>
                    <p className={styles.text}>
                        Вы уверены, что хотите удалить эту привычку? Это действие нельзя отменить.
                    </p>
                </div>
                <div className={styles.actions}>
                    <button type="button" className={styles.btnSecondary} onClick={handleCancel}>
                        Отменить
                    </button>
                    <button type="button" className={styles.btnDanger} onClick={handleConfirm}>
                        Удалить
                    </button>
                </div>
            </div>
        </div>
    );
}

export default DeleteModal;

