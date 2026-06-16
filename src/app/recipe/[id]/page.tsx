// src/app/recipe/[id]/page.tsx
'use client';

import { useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useAppSelector, useAppDispatch } from '@/lib/hooks/hooks';
import { loadCurrentRecipe } from '@/features/pantry/pantrySlice';
import { ingredientMatches } from '@/lib/ingredientParser';
import { translateCuisine, translateDishType, translateDiet } from '@/lib/labelTranslations';
import { FavoriteButton } from '@/components/ui/favoriteButton/FavoriteButton';
import styles from './page.module.css';

export default function RecipePage() {
    // ВСЕ ХУКИ В САМОМ НАЧАЛЕ!
    const params = useParams();
    const router = useRouter();
    const dispatch = useAppDispatch();

    const recipe = useAppSelector((state) => state.pantry.currentRecipe);
    const selectedProducts = useAppSelector((state) => state.pantry.selectedProducts);

    const urlId = decodeURIComponent(params.id as string);

    useEffect(() => {
        dispatch(loadCurrentRecipe());
    }, [dispatch]);

    const isValidRecipe = recipe && recipe.id === urlId;

    const isIngredientInPantry = (ingredientEnName: string) => {
        return selectedProducts.some((product) =>
            ingredientMatches(ingredientEnName, product.enName)
        );
    };

    const totalIngredients = recipe?.ingredients.length || 0;
    const inPantryCount = recipe?.ingredients.filter((i) =>
        isIngredientInPantry(i.enName || i.name)
    ).length || 0;
    const missingCount = totalIngredients - inPantryCount;

    // ТЕПЕРЬ УСЛОВНЫЕ RETURN ПОСЛЕ ВСЕХ ХУКОВ
    if (!isValidRecipe) {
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
                <img src={recipe.image} alt={recipe.title} className={styles.image} />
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

                    <div className={styles.pantryStats}>
                        <div className={styles.statItem}>
                            <span className={styles.statNumber}>{inPantryCount}</span>
                            <span className={styles.statLabel}>есть в кладовой</span>
                        </div>
                        <div className={styles.statDivider} />
                        <div className={styles.statItem}>
                            <span className={styles.statNumber}>{missingCount}</span>
                            <span className={styles.statLabel}>нужно купить</span>
                        </div>
                        <div className={styles.statDivider} />
                        <div className={styles.statItem}>
                            <span className={styles.statNumber}>{totalIngredients}</span>
                            <span className={styles.statLabel}>всего ингредиентов</span>
                        </div>
                    </div>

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
                                <li
                                    key={ingredient.id}
                                    className={`${styles.ingredientItem} ${isInPantry ? styles.inPantry : styles.notInPantry}`}
                                >
                                    <span className={styles.ingredientIcon}>{isInPantry ? '✓' : '🛒'}</span>
                                    <span className={styles.ingredientName}>{ingredient.name}</span>
                                </li>
                            );
                        })}
                    </ul>
                </section>

                <section className={styles.instructionsSection}>
                    <h2 className={styles.sectionTitle}>Приготовление</h2>
                    {recipe.url ? (
                        <div className={styles.instructionsContent}>
                            <p className={styles.instructionsText}>
                                Подробные пошаговые инструкции доступны на сайте автора рецепта.
                                Там вы найдёте все секреты приготовления, фото и советы от шефа.
                            </p>
                            <a href={recipe.url} target="_blank" rel="noopener noreferrer" className={styles.externalLink}>
                                <span>Открыть полный рецепт с инструкциями</span>
                                <span className={styles.linkArrow}>→</span>
                            </a>
                            <p className={styles.instructionsNote}>
                                💡 Ссылка откроется в новой вкладке. Вы вернётесь к нам, когда закроете её.
                            </p>
                        </div>
                    ) : (
                        <div className={styles.instructionsContent}>
                            <p className={styles.instructionsText}>К сожалению, инструкции для этого рецепта недоступны.</p>
                        </div>
                    )}
                </section>
            </div>
        </div>
    );
}