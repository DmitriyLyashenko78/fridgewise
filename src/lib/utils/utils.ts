// src/lib/utils.ts
import { Product } from '../productCategories';
import type { Ingredient } from '@/types/recipe';
import { ingredientMatches } from '../ingredientParser';

export function getMissingIngredients(
    recipeIngredients: Ingredient[],
    selectedProducts: Product[]
): Ingredient[] {
    return recipeIngredients.filter((ingredient) => {
        // Берем английское название для сравнения. Если его нет (например, в моках), берем обычное name
        const nameToMatch = ingredient.enName || ingredient.name;

        const isInPantry = selectedProducts.some((product) =>
            ingredientMatches(nameToMatch, product.enName)
        );

        return !isInPantry;
    });
}

export function formatMissingIngredients(missingIngredients: Ingredient[]): string {
    // Форматируем для отображения, используя русские названия (name)
    return missingIngredients.map((i) => i.name).join(', ');
}