// src/components/pantry/SelectedProductsList/SelectedProductsList.tsx
'use client';

import { useAppSelector, useAppDispatch } from '@/lib/hooks/hooks';
import { removeProduct, clearAllProducts } from '@/features/pantry/pantrySlice';
import styles from './SelectedProductsList.module.css';

interface SelectedProductsListProps {
    onFindRecipes?: () => void;
    onClearAll: () => void;  // <-- новый пропс
}


export function SelectedProductsList({ onFindRecipes, onClearAll }: SelectedProductsListProps) {
    const dispatch = useAppDispatch();
    const selectedProducts = useAppSelector((state) => state.pantry.selectedProducts);

    if (selectedProducts.length === 0) {
        return null;
    }

    const handleFindRecipes = () => {
        if (onFindRecipes) {
            onFindRecipes();
        } else {
            console.log('Поиск рецептов с продуктами:', selectedProducts);
        }
    };

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <span className={styles.count}>Выбрано: {selectedProducts.length}</span>
                <div className={styles.actions}>
                    <button
                        onClick={handleFindRecipes}
                        className={styles.findBtn}
                    >
                        Найти рецепты
                    </button>
                    <button
                        onClick={onClearAll}
                        className={styles.clearAllBtn}
                    >
                        Очистить всё
                    </button>
                </div>
            </div>
            <div className={styles.tagsContainer}>
                {selectedProducts.map((product) => (
                    <div key={product.id} className={styles.tag}>
                        <span className={styles.tagName}>{product.name}</span>
                        <button
                            onClick={() => dispatch(removeProduct(product.id))}
                            className={styles.tagRemove}
                            aria-label={`Удалить ${product.name}`}
                        >
                            ×
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}