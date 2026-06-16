// src/features/pantry/pantrySlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Product } from '@/lib/productCategories';
import type { Recipe } from '@/types/recipe';

interface PantryFilters {
    maxCalories: number;
    maxTime: number;
}

interface PantryState {
    selectedProducts: Product[];
    filters: PantryFilters;
    currentRecipe: Recipe | null;
    activeDietaryFilter: string | null; // 'vegetarian' | 'vegan' | 'gluten-free' | null
}

const initialState: PantryState = {
    selectedProducts: [],
    filters: {
        maxCalories: 1000,
        maxTime: 60,
    },
    currentRecipe: null,
    activeDietaryFilter: null,
};

const pantrySlice = createSlice({
    name: 'pantry',
    initialState,
    reducers: {
        addProduct: (state, action: PayloadAction<Product>) => {
            const exists = state.selectedProducts.find((p) => p.id === action.payload.id);
            if (!exists) {
                state.selectedProducts.push(action.payload);
            }
        },
        removeProduct: (state, action: PayloadAction<string>) => {
            state.selectedProducts = state.selectedProducts.filter((p) => p.id !== action.payload);
        },
        clearAllProducts: (state) => {
            state.selectedProducts = [];
        },
        setMaxCalories: (state, action: PayloadAction<number>) => {
            state.filters.maxCalories = action.payload;
        },
        setMaxTime: (state, action: PayloadAction<number>) => {
            state.filters.maxTime = action.payload;
        },
        setCurrentRecipe: (state, action: PayloadAction<Recipe | null>) => {
            state.currentRecipe = action.payload;
            if (typeof window !== 'undefined') {
                if (action.payload) {
                    localStorage.setItem('fridgewise_current_recipe', JSON.stringify(action.payload));
                } else {
                    localStorage.removeItem('fridgewise_current_recipe');
                }
            }
        },
        loadCurrentRecipe: (state) => {
            if (typeof window !== 'undefined') {
                const stored = localStorage.getItem('fridgewise_current_recipe');
                if (stored) {
                    try {
                        state.currentRecipe = JSON.parse(stored);
                    } catch (e) {
                        console.error('Failed to parse current recipe', e);
                    }
                }
            }
        },
        setDietaryFilter: (state, action: PayloadAction<string | null>) => {
            state.activeDietaryFilter = action.payload;
        },
    },
});

export const {
    addProduct,
    removeProduct,
    clearAllProducts,
    setMaxCalories,
    setMaxTime,
    setCurrentRecipe,
    loadCurrentRecipe,
    setDietaryFilter,
} = pantrySlice.actions;

export default pantrySlice.reducer;