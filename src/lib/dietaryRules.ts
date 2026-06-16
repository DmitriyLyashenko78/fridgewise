// src/lib/dietaryRules.ts

// ID продуктов, которые являются мясом (должны совпадать с id в productCategories.ts)
export const MEAT_IDS = ['beef', 'pork', 'chicken_breast', 'chicken_thighs', 'turkey', 'mince', 'bacon'];

// ID продуктов, которые являются рыбой/морепродуктами
export const FISH_IDS = ['salmon', 'tuna', 'cod', 'shrimp', 'squid', 'trout'];

// ID молочных продуктов и яиц
export const DAIRY_IDS = ['eggs', 'milk', 'cream', 'butter', 'yogurt', 'kefir', 'hard_cheese', 'soft_cheese', 'cottage_cheese', 'sour_cream'];

// ID продуктов с глютеном
export const GLUTEN_IDS = ['bread_white', 'bread_black', 'pasta', 'flour', 'buns', 'lavash', 'tortilla'];

/**
 * Возвращает массив ID продуктов, которые конфликтуют с выбранным фильтром.
 * Эти продукты нужно исключить из поиска и сделать неактивными в UI.
 */
export const getConflictingIds = (filter: string | null): string[] => {
    if (filter === 'vegetarian') {
        return [...MEAT_IDS, ...FISH_IDS];
    }
    if (filter === 'vegan') {
        return [...MEAT_IDS, ...FISH_IDS, ...DAIRY_IDS];
    }
    if (filter === 'gluten-free') {
        return [...GLUTEN_IDS];
    }
    return [];
};