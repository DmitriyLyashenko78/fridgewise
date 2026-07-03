
import React from 'react';
import styles from '@/app/recipe/[id]/page.module.css'; // путь к твоим стилям

interface IngredientItemProps {
    id: number | string;
    name: string;
    isInPantry: boolean;
}

export const IngredientItem: React.FC<IngredientItemProps> = React.memo(({
                                                                             id,
                                                                             name,
                                                                             isInPantry
                                                                         }) => {
    return (
        <li
            key={id}
            className={`${styles.ingredientItem} ${isInPantry ? styles.inPantry : styles.notInPantry}`}
        >
            <span className={styles.ingredientIcon}>{isInPantry ? '✓' : '🛒'}</span>
            <span className={styles.ingredientName}>{name}</span>
        </li>
    );
});

IngredientItem.displayName = 'IngredientItem';