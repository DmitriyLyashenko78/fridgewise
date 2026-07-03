// src/app/page.tsx
'use client';

import { ProductSelector } from '@/components/pantry/ProductSelector/ProductSelector';
import { SelectedProductsList } from '@/components/pantry/SelectedProductsList/SelectedProductsList';
import { RecipeCard } from '@/components/recipe/RecipeCard';
import { RecipeCardSkeleton } from '@/components/recipe/RecipeCardSkeleton';
import { FilterSlider } from '@/components/ui/filterSlider/FilterSlider';
import { useAppSelector, useAppDispatch } from '@/lib/hooks/hooks';
import {
    setMaxCalories,
    setMaxTime,
    setDietaryFilter,
    clearAllProducts,
} from '@/features/pantry/pantrySlice';
import { useLazySearchRecipesQuery } from '@/features/recipes/recipesApi';
import { getConflictingIds } from '@/lib/dietaryRules';
import { useRouter } from 'next/navigation';
import styles from './page.module.css';

const QUICK_FILTERS = [
    { id: 'vegetarian', label: 'Вегетарианское', icon: '🥗', health: 'vegetarian' },
    { id: 'high-protein', label: 'Много белка', icon: '💪', diet: 'high-protein' },
    { id: 'gluten-free', label: 'Без глютена', icon: '🌾', health: 'gluten-free' },
    { id: 'sugar-conscious', label: 'Без добавленного сахара', icon: '🍬', health: 'sugar-conscious' },
    { id: 'spicy', label: 'Острое', icon: '🌶️', ingredientQuery: 'spicy' },
    { id: 'soup', label: 'Супы', icon: '🍲', dishType: 'soup' },
];

export default function HomePage() {
    const router = useRouter();
    const dispatch = useAppDispatch();

    const selectedProducts = useAppSelector((state) => state.pantry.selectedProducts);
    const filters = useAppSelector((state) => state.pantry.filters);
    const activeDietaryFilter = useAppSelector((state) => state.pantry.activeDietaryFilter);

    const [triggerSearch, { data: fetchedRecipes, isFetching, error }] = useLazySearchRecipesQuery();

    const recipesToShow = fetchedRecipes || [];

    // Список ID продуктов, которые конфликтуют с текущим фильтром
    const conflictingIds = getConflictingIds(activeDietaryFilter);

    // 1. Клик по тегу быстрого фильтра
    const handleQuickFilterClick = (filterId: string) => {
        const newFilterId = activeDietaryFilter === filterId ? null : filterId;
        dispatch(setDietaryFilter(newFilterId));
    };

    // 2. Клик по кнопке "Очистить всё" — сбрасывает ВСЁ: и кладовую, и фильтр
    const handleClearAll = () => {
        dispatch(clearAllProducts());
        dispatch(setDietaryFilter(null));
    };

    // 3. Клик по кнопке "Найти рецепты"
    const handleFindRecipes = () => {
        // Исключаем конфликтующие продукты из запроса
        const validProducts = selectedProducts.filter((p) => !conflictingIds.includes(p.id));
        const pantryQuery = validProducts.map((p) => p.enName).join(',');

        const searchParams: any = {
            ingredientQuery: pantryQuery || 'healthy dinner',
            maxCalories: filters.maxCalories,
            maxTime: filters.maxTime,
        };

        // Добавляем параметры быстрого фильтра, если он активен
        if (activeDietaryFilter) {
            const filter = QUICK_FILTERS.find((f) => f.id === activeDietaryFilter);
            if (filter) {
                if (filter.health) searchParams.health = filter.health;
                if (filter.diet) searchParams.diet = filter.diet;
                if (filter.dishType) searchParams.dishType = filter.dishType;
                if (filter.ingredientQuery) {
                    searchParams.ingredientQuery = searchParams.ingredientQuery
                        ? `${searchParams.ingredientQuery},${filter.ingredientQuery}`
                        : filter.ingredientQuery;
                }
            }
        }

        triggerSearch(searchParams);
    };

    const handleRecipeClick = (recipe: any) => {
        dispatch({ type: 'pantry/setCurrentRecipe', payload: recipe });
        const encodedId = encodeURIComponent(recipe.id);
        router.push(`/recipe/${encodedId}`);
    };

    const isRateLimitError = error && 'status' in error && (error.status === 403 || error.status === 429);

    return (
        <main className={styles.container}>
            <header className={styles.header}>
                <div className={styles.headerGrid}>
                    <div className={styles.headerCenter}>
                        <h1 className={styles.title}>Кулинарный Помощник</h1>
                        <p className={styles.subtitle}>Выберите продукты и нажмите «Найти рецепты»</p>
                    </div>
                    <div className={styles.headerRight}>
                        <button onClick={() => router.push('/favorites')} className={styles.favoritesBtn}>
                            <span className={styles.favoritesIcon}>❤️</span>
                            <span>Избранное</span>
                        </button>
                    </div>
                </div>
            </header>

            {/* Блок быстрых фильтров */}
            <div className={styles.quickFiltersContainer}>
                {QUICK_FILTERS.map((filter) => (
                    <button
                        key={filter.id}
                        className={`${styles.filterChip} ${activeDietaryFilter === filter.id ? styles.filterChipActive : ''}`}
                        onClick={() => handleQuickFilterClick(filter.id)}
                    >
                        <span className={styles.filterIcon}>{filter.icon}</span>
                        {filter.label}
                    </button>
                ))}
            </div>

            <section className={styles.selectorSection}>
                <ProductSelector />

                <div className={styles.filtersContainer}>
                    <FilterSlider
                        label="Максимум калорий"
                        value={filters.maxCalories}
                        min={100}
                        max={1500}
                        step={50}
                        unit="ккал"
                        onChange={(val) => dispatch(setMaxCalories(val))}
                    />
                    <FilterSlider
                        label="Время приготовления"
                        value={filters.maxTime}
                        min={5}
                        max={120}
                        step={5}
                        unit="мин"
                        onChange={(val) => dispatch(setMaxTime(val))}
                    />
                </div>

                <SelectedProductsList
                    onFindRecipes={handleFindRecipes}
                    onClearAll={handleClearAll}
                />
            </section>

            <section className={styles.recipesSection}>
                <h2 className={styles.sectionTitle}>Найденные рецепты</h2>

                {error && (
                    <div className={styles.apiErrorBanner}>
                        <div className={styles.errorIcon}>⏳</div>
                        <div className={styles.errorContent}>
                            <h3 className={styles.errorTitle}>
                                {isRateLimitError ? 'Лимит бесплатных запросов исчерпан' : 'Ошибка при поиске рецептов'}
                            </h3>
                            <p className={styles.errorText}>
                                {isRateLimitError
                                    ? 'Бесплатный тариф Edamam позволяет делать только 10 запросов в минуту. Подождите 60 секунд и попробуйте снова.'
                                    : 'Проверьте подключение к интернету и попробуйте еще раз.'}
                            </p>
                        </div>
                    </div>
                )}

                {!error && (
                    <div className={styles.recipesGrid}>
                        {isFetching ? (
                            Array.from({ length: 6 }).map((_, index) => (
                                <RecipeCardSkeleton key={index} />
                            ))
                        ) : recipesToShow.length > 0 ? (
                            recipesToShow.slice(0, 18).map((recipe) => (
                                <RecipeCard
                                    key={recipe.id}
                                    recipe={recipe}
                                    selectedProducts={selectedProducts}
                                    onClick={() => handleRecipeClick(recipe)}
                                />
                            ))
                        ) : (
                            <div className={styles.emptyState}>
                                <span className={styles.emptyIcon}>🍳</span>
                                <p>
                                    {activeDietaryFilter
                                        ? `По фильтру "${QUICK_FILTERS.find(f => f.id === activeDietaryFilter)?.label}" ничего не найдено. Попробуйте убрать фильтр или выбрать другие продукты.`
                                        : 'По вашему запросу ничего не найдено. Попробуйте изменить фильтры или выбрать другие продукты.'}
                                </p>
                            </div>
                        )}
                    </div>
                )}
            </section>
        </main>
    );
}