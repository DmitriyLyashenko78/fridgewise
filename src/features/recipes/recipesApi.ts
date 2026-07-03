// src/features/recipes/recipesApi.ts
import { createApi } from '@reduxjs/toolkit/query/react';
import { edamamBaseQuery } from '@/lib/api';
import { extractAndTranslateIngredient } from '@/lib/ingredientParser';
import type { Recipe, SearchFilters } from '@/types/recipe';

interface EdamamNutrient {
    label: string;
    quantity: number;
    unit: string;
}

interface EdamamHit {
    recipe: {
        uri: string;
        label: string;
        image: string;
        totalTime: number;
        yield: number;
        calories: number;
        ingredientLines: string[];
        url?: string;
        cuisineType?: string[];
        dishType?: string[];
        dietLabels?: string[];
        healthLabels?: string[];
        totalNutrients?: {
            PROCNT?: EdamamNutrient; // Белки
            FAT?: EdamamNutrient;    // Жиры
            CHOCDF?: EdamamNutrient; // Углеводы
            SUGAR?: EdamamNutrient & { added?: number }; // Сахар
        };
    };
}

interface EdamamResponse {
    hits: EdamamHit[];
    count: number;
}

export const recipesApi = createApi({
    reducerPath: 'recipesApi',
    baseQuery: edamamBaseQuery,
    endpoints: (builder) => ({
        searchRecipes: builder.query<Recipe[], SearchFilters>({
            query: (filters) => {
                const q = filters.ingredientQuery || 'healthy dinner';
                const params: Record<string, any> = { type: 'public', q };

                if (filters.maxCalories !== undefined) {
                    params.calories = `0-${filters.maxCalories}`;
                }
                if (filters.maxTime !== undefined) {
                    params.time = `0-${filters.maxTime}`;
                }

                // Строгие параметры фильтрации Edamam
                if (filters.health) params.health = filters.health;
                if (filters.diet) params.diet = filters.diet;
                if (filters.cuisineType) params.cuisineType = filters.cuisineType;
                if (filters.dishType) params.dishType = filters.dishType;
                if (filters.mealType) params.mealType = filters.mealType;

                return { url: '', params };
            },

            transformResponse: (response: EdamamResponse) => {
                return response.hits
                    // 👇 ПОСТ-ФИЛЬТРАЦИЯ: убираем рецепты с добавленным сахаром > 5г на порцию
                    .filter((hit) => {
                        const addedSugar = hit.recipe.totalNutrients?.SUGAR?.added ?? 0;
                        const servings = hit.recipe.yield || 2;
                        const addedSugarPerServing = addedSugar / servings;
                        return addedSugarPerServing <= 5;
                    })
                    .map((hit) => {
                        const servings = hit.recipe.yield || 2;
                        const nutrients = hit.recipe.totalNutrients || {};

                        return {
                            id: hit.recipe.uri,
                            title: hit.recipe.label,
                            image: hit.recipe.image,
                            readyInMinutes: hit.recipe.totalTime || 30,
                            servings: servings,
                            summary: '',
                            ingredients: hit.recipe.ingredientLines.map((line, index) => {
                                const parsed = extractAndTranslateIngredient(line);
                                return {
                                    id: `ing-${index}`,
                                    name: parsed.name,
                                    enName: parsed.enName,
                                    amount: 1,
                                    unit: 'шт',
                                };
                            }),
                            // 👇 Реальные нутриенты на порцию
                            nutrition: {
                                calories: Math.round((hit.recipe.calories || 0) / servings),
                                protein: Math.round((nutrients.PROCNT?.quantity || 0) / servings),
                                fat: Math.round((nutrients.FAT?.quantity || 0) / servings),
                                carbs: Math.round((nutrients.CHOCDF?.quantity || 0) / servings),
                            },
                            url: hit.recipe.url,
                            cuisineType: hit.recipe.cuisineType,
                            dishType: hit.recipe.dishType,
                            dietLabels: hit.recipe.dietLabels,
                            healthLabels: hit.recipe.healthLabels,
                        };
                    });
            },
        }),
    }),
});

export const { useSearchRecipesQuery, useLazySearchRecipesQuery } = recipesApi;