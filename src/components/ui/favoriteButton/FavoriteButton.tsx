// src/components/ui/FavoriteButton.tsx
'use client';

import { useAppSelector, useAppDispatch } from '@/lib/hooks/hooks';
import { toggleFavorite, loadFavorites } from '@/features/favorites/favoritesSlice';
import type { Recipe } from '@/types/recipe';
import { useEffect } from 'react';
import styles from './FavoriteButton.module.css';

interface FavoriteButtonProps {
    recipe: Recipe;
    variant?: 'small' | 'large';
}

export function FavoriteButton({ recipe, variant = 'small' }: FavoriteButtonProps) {
    const dispatch = useAppDispatch();
    const { items, isLoaded } = useAppSelector((state) => state.favorites);

    // При первом рендере загружаем данные из LocalStorage
    useEffect(() => {
        if (!isLoaded) {
            dispatch(loadFavorites());
        }
    }, [isLoaded, dispatch]);

    const isFavorite = items.some((item) => item.id === recipe.id);

    const handleClick = (e: React.MouseEvent) => {
        e.stopPropagation(); // Чтобы клик по сердечку не триггерил клик по карточке
        dispatch(toggleFavorite(recipe));
    };

    // Пока не загрузились данные из LS, показываем неактивную кнопку, чтобы избежать мерцания
    if (!isLoaded) {
        return (
            <button className={`${styles.button} ${styles[variant]} ${styles.loading}`} disabled>
                <span className={styles.icon}>🤍</span>
            </button>
        );
    }

    return (
        <button
            className={`${styles.button} ${styles[variant]} ${isFavorite ? styles.active : ''}`}
            onClick={handleClick}
            aria-label={isFavorite ? 'Удалить из избранного' : 'Добавить в избранное'}
        >
            <span className={styles.icon}>{isFavorite ? '❤️' : '🤍'}</span>
        </button>
    );
}