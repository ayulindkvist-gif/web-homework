import { store } from './store.js';

class DragDropManager {
    constructor() {
        this.isSupported = this.checkDragDropSupport();
        this.draggedElement = null;
        this.draggedId = null;
        this.placeholder = null;
        this.container = null;
    }

    checkDragDropSupport() {
        const div = document.createElement('div');
        return ('draggable' in div) && ('ondragstart' in div) && ('ondrop' in div);
    }

    init(containerSelector) {
        if (!this.isSupported) {
            console.warn('Drag and Drop API не поддерживается в этом браузере');
            return false;
        }

        this.container = document.querySelector(containerSelector);
        if (!this.container) {
            console.warn('Контейнер для Drag and Drop не найден');
            return false;
        }

        this.createPlaceholder();
        this.bindContainerEvents();
        
        return true;
    }

    createPlaceholder() {
        this.placeholder = document.createElement('div');
        this.placeholder.className = 'habit-item habit-item--placeholder';
        this.placeholder.innerHTML = '<span>Перетащите сюда</span>';
    }

    makeItemDraggable(element) {
        if (!this.isSupported || !element) return;

        element.setAttribute('draggable', 'true');
        element.classList.add('habit-item--draggable');

        element.addEventListener('dragstart', (e) => this.handleDragStart(e));
        element.addEventListener('dragend', (e) => this.handleDragEnd(e));
        element.addEventListener('dragover', (e) => this.handleDragOver(e));
        element.addEventListener('dragenter', (e) => this.handleDragEnter(e));
        element.addEventListener('dragleave', (e) => this.handleDragLeave(e));
        element.addEventListener('drop', (e) => this.handleDrop(e));

        element.addEventListener('touchstart', (e) => this.handleTouchStart(e), { passive: false });
        element.addEventListener('touchmove', (e) => this.handleTouchMove(e), { passive: false });
        element.addEventListener('touchend', (e) => this.handleTouchEnd(e));
    }

    handleDragStart(e) {
        const habitItem = e.target.closest('.habit-item');
        if (!habitItem) return;

        this.draggedElement = habitItem;
        this.draggedId = parseInt(habitItem.dataset.id);

        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', this.draggedId);

        requestAnimationFrame(() => {
            habitItem.classList.add('habit-item--dragging');
        });

        this.container.classList.add('habit-list--dragging');
    }

    handleDragEnd(e) {
        if (this.draggedElement) {
            this.draggedElement.classList.remove('habit-item--dragging');
        }

        this.container.classList.remove('habit-list--dragging');
        
        document.querySelectorAll('.habit-item--drag-over').forEach(el => {
            el.classList.remove('habit-item--drag-over');
        });

        if (this.placeholder.parentNode) {
            this.placeholder.remove();
        }

        this.draggedElement = null;
        this.draggedId = null;
    }

    handleDragOver(e) {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';

        const habitItem = e.target.closest('.habit-item');
        if (!habitItem || habitItem === this.draggedElement || habitItem === this.placeholder) {
            return;
        }

        const rect = habitItem.getBoundingClientRect();
        const midY = rect.top + rect.height / 2;
        
        if (e.clientY < midY) {
            habitItem.parentNode.insertBefore(this.placeholder, habitItem);
        } else {
            habitItem.parentNode.insertBefore(this.placeholder, habitItem.nextSibling);
        }
    }

    handleDragEnter(e) {
        e.preventDefault();
        const habitItem = e.target.closest('.habit-item');
        if (habitItem && habitItem !== this.draggedElement && habitItem !== this.placeholder) {
            habitItem.classList.add('habit-item--drag-over');
        }
    }

    handleDragLeave(e) {
        const habitItem = e.target.closest('.habit-item');
        if (habitItem) {
            habitItem.classList.remove('habit-item--drag-over');
        }
    }

    handleDrop(e) {
        e.preventDefault();
        
        const habitItem = e.target.closest('.habit-item');
        if (!habitItem || habitItem === this.draggedElement) {
            return;
        }

        const targetId = parseInt(habitItem.dataset.id);
        if (isNaN(targetId) || isNaN(this.draggedId)) {
            return;
        }

        const rect = habitItem.getBoundingClientRect();
        const midY = rect.top + rect.height / 2;
        const insertBefore = e.clientY < midY;

        store.reorderHabits(this.draggedId, targetId, insertBefore);
        
        this.showReorderFeedback();
    }

    handleTouchStart(e) {
        if (e.touches.length !== 1) return;
        
        const habitItem = e.target.closest('.habit-item');
        if (!habitItem) return;

        if (e.target.closest('.habit-item__checkbox') || 
            e.target.closest('.habit-item__edit') || 
            e.target.closest('.habit-item__delete')) {
            return;
        }

        this.touchStartTime = Date.now();
        this.touchStartY = e.touches[0].clientY;
        this.touchStartX = e.touches[0].clientX;
        this.touchElement = habitItem;

        this.longPressTimer = setTimeout(() => {
            this.startTouchDrag(habitItem, e.touches[0]);
        }, 500);
    }

    handleTouchMove(e) {
        if (!this.draggedElement) {
            const deltaY = Math.abs(e.touches[0].clientY - this.touchStartY);
            const deltaX = Math.abs(e.touches[0].clientX - this.touchStartX);
            
            if (deltaY > 10 || deltaX > 10) {
                clearTimeout(this.longPressTimer);
            }
            return;
        }

        e.preventDefault();

        const touch = e.touches[0];
        const elementBelow = document.elementFromPoint(touch.clientX, touch.clientY);
        const habitItem = elementBelow?.closest('.habit-item');

        if (habitItem && habitItem !== this.draggedElement && habitItem !== this.placeholder) {
            const rect = habitItem.getBoundingClientRect();
            const midY = rect.top + rect.height / 2;

            if (touch.clientY < midY) {
                habitItem.parentNode.insertBefore(this.placeholder, habitItem);
            } else {
                habitItem.parentNode.insertBefore(this.placeholder, habitItem.nextSibling);
            }
        }
    }

    handleTouchEnd(e) {
        clearTimeout(this.longPressTimer);

        if (!this.draggedElement) {
            return;
        }

        let reordered = false;

        if (this.placeholder.parentNode) {
            const items = Array.from(this.container.querySelectorAll('.habit-item:not(.habit-item--placeholder)'));
            const placeholderIndex = Array.from(this.container.children).indexOf(this.placeholder);
            
            const targetItem = items.find((item) => {
                const itemIndex = Array.from(this.container.children).indexOf(item);
                return itemIndex === placeholderIndex + 1 || itemIndex === placeholderIndex - 1;
            });

            if (targetItem) {
                const targetId = parseInt(targetItem.dataset.id);
                if (!isNaN(targetId) && !isNaN(this.draggedId)) {
                    const insertBefore = Array.from(this.container.children).indexOf(this.placeholder) < 
                                        Array.from(this.container.children).indexOf(targetItem);
                    
                    store.reorderHabits(this.draggedId, targetId, insertBefore);
                    reordered = true;
                }
            }

            this.placeholder.remove();
        }

        this.draggedElement.classList.remove('habit-item--dragging');
        this.container.classList.remove('habit-list--dragging');
        
        this.draggedElement = null;
        this.draggedId = null;
        this.touchElement = null;

        if (reordered) {
            this.showReorderFeedback();
        }
    }

    startTouchDrag(element, touch) {
        this.draggedElement = element;
        const id = parseInt(element.dataset.id);
        if (isNaN(id)) return;
        
        this.draggedId = id;
        element.classList.add('habit-item--dragging');
        this.container.classList.add('habit-list--dragging');

        navigator.vibrate?.(50);
    }

    bindContainerEvents() {
        this.container.addEventListener('dragover', (e) => {
            e.preventDefault();
        });

        this.container.addEventListener('drop', (e) => {
            e.preventDefault();
        });
    }

    showReorderFeedback() {
        const toast = document.createElement('div');
        toast.className = 'drag-feedback-toast';
        toast.textContent = 'Порядок сохранён';
        document.body.appendChild(toast);

        setTimeout(() => {
            toast.classList.add('drag-feedback-toast--hide');
            setTimeout(() => toast.remove(), 300);
        }, 1500);
    }

    updateDraggableItems() {
        if (!this.isSupported || !this.container) return;

        const items = this.container.querySelectorAll('.habit-item:not(.habit-item--placeholder)');
        items.forEach(item => {
            if (!item.hasAttribute('draggable')) {
                this.makeItemDraggable(item);
            }
        });
    }

    getStatus() {
        return {
            isSupported: this.isSupported,
            message: this.isSupported 
                ? 'Перетаскивайте привычки для изменения порядка' 
                : 'Перетаскивание не поддерживается в этом браузере'
        };
    }
}

export const dragDropManager = new DragDropManager();

export function initDragDrop() {
    const initialized = dragDropManager.init('.habit-list');
    const dragHint = document.getElementById('drag-hint');
    
    if (initialized) {
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                mutation.addedNodes.forEach((node) => {
                    if (node.nodeType === 1 && node.classList?.contains('habit-item')) {
                        dragDropManager.makeItemDraggable(node);
                    }
                });
            });
        });

        const container = document.querySelector('.habit-list');
        if (container) {
            observer.observe(container, { childList: true });
        }

        dragDropManager.updateDraggableItems();
        
        if (dragHint) {
            dragHint.style.display = '';
        }
    } else {
        if (dragHint) {
            dragHint.style.display = 'none';
        }
    }

    return initialized;
}

