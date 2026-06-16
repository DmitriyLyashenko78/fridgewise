// src/app/favorites/page.tsx
'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAppSelector, useAppDispatch } from '@/lib/hooks/hooks';
import { loadFavorites } from '@/features/favorites/favoritesSlice';
import { setCurrentRecipe } from '@/features/pantry/pantrySlice';
import { RecipeCard } from '@/components/recipe/RecipeCard';
import styles from './page.module.css';

export default function FavoritesPage() {
    const router = useRouter();
    const dispatch = useAppDispatch();

    const { items: favorites, isLoaded } = useAppSelector((state) => state.favorites);
    const selectedProducts = useAppSelector((state) => state.pantry.selectedProducts);

    useEffect(() => {
        if (!isLoaded) {
            dispatch(loadFavorites());
        }
    }, [isLoaded, dispatch]);

    const handleRecipeClick = (recipe: any) => {
        dispatch(setCurrentRecipe(recipe));
        const encodedId = encodeURIComponent(recipe.id);
        router.push(`/recipe/${encodedId}`);
    };

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <button onClick={() => router.push('/')} className={styles.backBtn}>
                    ← На главную
                </button>
                <h1 className={styles.title}>Избранное</h1>
                <p className={styles.subtitle}>
                    {favorites.length > 0
                        ? `${favorites.length} ${getRecipeWord(favorites.length)} сохранено`
                        : 'Ваши любимые рецепты'}
                </p>
            </header>

            {!isLoaded ? (
                <div className={styles.loading}>
                    <div className={styles.spinner} />
                    <p>Загрузка избранного...</p>
                </div>
            ) : favorites.length === 0 ? (
                <div className={styles.emptyState}>
                    <span className={styles.emptyIcon}>💔</span>
                    <h2 className={styles.emptyTitle}>Здесь пока пусто</h2>
                    <p className={styles.emptyText}>
                        Добавьте рецепты в избранное, нажав на сердечко ❤️ в карточке рецепта или на странице рецепта.
                    </p>
                    <button onClick={() => router.push('/')} className={styles.exploreBtn}>
                        Найти рецепты
                    </button>
                </div>
            ) : (
                <div className={styles.recipesGrid}>
                    {favorites.map((recipe) => (
                        <RecipeCard
                            key={recipe.id}
                            recipe={recipe}
                            selectedProducts={selectedProducts}
                            onClick={() => handleRecipeClick(recipe)}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}

// Функция для правильного склонения слова "рецепт"
function getRecipeWord(count: number): string {
    const lastTwo = count % 100;
    const lastOne = count % 10;

    if (lastTwo >= 11 && lastTwo <= 14) return 'рецептов';
    if (lastOne === 1) return 'рецепт';
    if (lastOne >= 2 && lastOne <= 4) return 'рецепта';
    return 'рецептов';
}