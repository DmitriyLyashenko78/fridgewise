// src/components/recipe/RecipeCard.tsx
'use client';

import { Recipe } from '@/types/recipe';
import { Product } from '@/lib/productCategories';
import { getMissingIngredients, formatMissingIngredients } from '@/lib/utils/utils';
import { FavoriteButton } from '@/components/ui/favoriteButton/FavoriteButton'; // <-- Новый импорт
import styles from './RecipeCard.module.css';

interface RecipeCardProps {
    recipe: Recipe;
    selectedProducts: Product[];
    onClick: () => void;
}

export function RecipeCard({ recipe, selectedProducts, onClick }: RecipeCardProps) {
    const missingIngredients = getMissingIngredients(recipe.ingredients, selectedProducts);
    const hasMissing = missingIngredients.length > 0;

    return (
        <div className={styles.card} onClick={onClick}>
            <div className={styles.imageWrapper}>
                <img src={recipe.image} alt={recipe.title} className={styles.image} />
                {/* Кнопка избранного поверх картинки */}
                <div className={styles.favoriteOverlay}>
                    <FavoriteButton recipe={recipe} variant="small" />
                </div>
            </div>

            <div className={styles.content}>
                <h3 className={styles.title}>{recipe.title}</h3>

                <div className={styles.meta}>
                    <span className={styles.metaItem}>⏱ {recipe.readyInMinutes} мин</span>
                    <span className={styles.metaItem}>🔥 {recipe.nutrition.calories} ккал</span>
                    <span className={styles.metaItem}>👥 {recipe.servings} порц.</span>
                </div>

                <p className={styles.summary}>{recipe.summary || 'Вкусный и проверенный рецепт'}</p>

                {hasMissing && (
                    <div className={styles.missingBlock}>
                        <span className={styles.missingIcon}>🛒</span>
                        <span className={styles.missingText}>
              Не хватает: {formatMissingIngredients(missingIngredients)}
            </span>
                    </div>
                )}

                {!hasMissing && selectedProducts.length > 0 && (
                    <div className={styles.completeBlock}>
                        <span className={styles.completeIcon}>✓</span>
                        <span className={styles.completeText}>Все ингредиенты есть!</span>
                    </div>
                )}
            </div>
        </div>
    );
}