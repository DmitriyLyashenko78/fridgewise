
'use client';

import { useEffect, useCallback } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { useAppSelector, useAppDispatch } from '@/lib/hooks/hooks';
import { loadCurrentRecipe } from '@/features/pantry/pantrySlice';
import { ingredientMatches } from '@/lib/ingredientParser';
import { translateCuisine, translateDishType, translateDiet } from '@/lib/labelTranslations';
import { FavoriteButton } from '@/components/ui/favoriteButton/FavoriteButton';
import { IngredientItem } from '@/components/IngredientItem/IngredientItem';
import { StatItem } from '@/components/statItem/StatItem';
import { InstructionsSection } from '@/components/instructionsSection/InstructionsSection';
import { Recipe } from '@/types/recipe';
import styles from './page.module.css';
import {useRecipeStats} from "@/lib/hooks/useRecipeStats";

export default function RecipePage() {
    const params = useParams();
    const router = useRouter();
    const dispatch = useAppDispatch();

    const recipe = useAppSelector((state) => state.pantry.currentRecipe) as Recipe | null;
    const selectedProducts = useAppSelector((state) => state.pantry.selectedProducts);

    const urlId = decodeURIComponent(params.id as string);

    useEffect(() => {
        dispatch(loadCurrentRecipe());
    }, [dispatch]);

    const isIngredientInPantry = useCallback(
        (ingredientEnName: string) => {
            return selectedProducts.some((product) =>
                ingredientMatches(ingredientEnName, product.enName)
            );
        },
        [selectedProducts]
    );

    const stats = useRecipeStats(recipe);

    if (!recipe || recipe.id !== urlId) {
        return (
            <div className={styles.error}>
                <h2>Рецепт не найден</h2>
                <p>Вернитесь на главную и выберите рецепт из списка</p>
                <button onClick={() => router.push('/')} className={styles.backBtn}>
                    ← Вернуться на главную
                </button>
            </div>
        );
    }

    return (
        <div className={styles.container}>
            <button onClick={() => router.back()} className={styles.backBtn}>
                ← Назад
            </button>

            <div className={styles.header}>
                <Image
                    src={recipe.image}
                    alt={recipe.title}
                    width={600}
                    height={400}
                    className={styles.image}
                    priority
                    unoptimized
                />
                <div className={styles.headerContent}>
                    <h1 className={styles.title}>{recipe.title}</h1>

                    <div className={styles.favoriteAction}>
                        <FavoriteButton recipe={recipe} variant="large" />
                    </div>

                    {(recipe.cuisineType?.length || recipe.dishType?.length) && (
                        <div className={styles.tagsRow}>
                            {recipe.cuisineType?.map((c) => (
                                <span key={c} className={`${styles.tag} ${styles.tagCuisine}`}>
                  🌍 {translateCuisine(c)}
                </span>
                            ))}
                            {recipe.dishType?.map((d) => (
                                <span key={d} className={`${styles.tag} ${styles.tagDish}`}>
                  🍽 {translateDishType(d)}
                </span>
                            ))}
                        </div>
                    )}

                    <div className={styles.meta}>
                        <div className={styles.metaItem}>
                            <span className={styles.metaIcon}>⏱</span>
                            <span>{recipe.readyInMinutes} мин</span>
                        </div>
                        <div className={styles.metaItem}>
                            <span className={styles.metaIcon}>🔥</span>
                            <span>{recipe.nutrition.calories} ккал/порц.</span>
                        </div>
                        <div className={styles.metaItem}>
                            <span className={styles.metaIcon}>👥</span>
                            <span>{recipe.servings} порц.</span>
                        </div>
                    </div>

                    {stats && (
                        <div className={styles.pantryStats}>
                            <StatItem number={stats.inPantry} label="есть в кладовой" />
                            <div className={styles.statDivider} />
                            <StatItem number={stats.missing} label="нужно купить" />
                            <div className={styles.statDivider} />
                            <StatItem number={stats.total} label="всего ингредиентов" />
                        </div>
                    )}

                    {recipe.dietLabels && recipe.dietLabels.length > 0 && (
                        <div className={styles.tagsRow}>
                            {recipe.dietLabels.slice(0, 5).map((label) => (
                                <span key={label} className={`${styles.tag} ${styles.tagDiet}`}>
                  ✓ {translateDiet(label)}
                </span>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            <div className={styles.content}>
                <section className={styles.ingredientsSection}>
                    <h2 className={styles.sectionTitle}>Ингредиенты</h2>
                    <ul className={styles.ingredientsList}>
                        {recipe.ingredients.map((ingredient) => {
                            const isInPantry = isIngredientInPantry(ingredient.enName || ingredient.name);
                            return (
                                <IngredientItem
                                    key={ingredient.id}
                                    id={ingredient.id}
                                    name={ingredient.name}
                                    isInPantry={isInPantry}
                                />
                            );
                        })}
                    </ul>
                </section>

                <InstructionsSection url={recipe.url} />
            </div>
        </div>
    );
}