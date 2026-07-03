
import { useMemo } from 'react';
import { useAppSelector } from '@/lib/hooks/hooks';
import { ingredientMatches } from '@/lib/ingredientParser';
import { Recipe } from '@/types/recipe'; // предположим, что у тебя есть такой тип

interface RecipeStats {
    total: number;
    inPantry: number;
    missing: number;
}

export const useRecipeStats = (recipe: Recipe | null): RecipeStats | null => {
    const selectedProducts = useAppSelector((state) => state.pantry.selectedProducts);

    return useMemo(() => {
        if (!recipe) return null;

        const total = recipe.ingredients.length;
        const inPantry = recipe.ingredients.filter((ingredient) =>
            selectedProducts.some((product) =>
                ingredientMatches(ingredient.enName || ingredient.name, product.enName)
            )
        ).length;

        return {
            total,
            inPantry,
            missing: total - inPantry,
        };
    }, [recipe, selectedProducts]);
};