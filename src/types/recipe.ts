
export interface Ingredient {
    id: string;
    name: string;
    enName?: string;
    amount: number;
    unit: string;
    image?: string;
}

export interface Nutrition {
    calories: number;
    protein: number;
    fat: number;
    carbs: number;
}

export interface Recipe {
    id: string;
    title: string;
    image: string;
    readyInMinutes: number;
    servings: number;
    summary: string;
    ingredients: Ingredient[];
    nutrition: Nutrition;
    equipment?: string[];
    url?: string;
    cuisineType?: string[];
    dishType?: string[];
    dietLabels?: string[];
    healthLabels?: string[];
}

export interface SearchFilters {
    maxCalories?: number;
    maxTime?: number;
    ingredientQuery?: string;
    health?: string;       // например, 'vegetarian', 'gluten-free'
    diet?: string;         // например, 'high-protein', 'low-carb'
    cuisineType?: string;  // например, 'italian', 'mexican'
    dishType?: string;     // например, 'soup', 'breakfast'
    mealType?: string;     // например, 'breakfast', 'lunch/dinner'
}

