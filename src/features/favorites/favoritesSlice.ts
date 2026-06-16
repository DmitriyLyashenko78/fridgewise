// src/features/favorites/favoritesSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { Recipe } from '@/types/recipe';

interface FavoritesState {
    items: Recipe[];
    isLoaded: boolean; // Флаг, чтобы избежать ошибок гидратации Next.js
}

const initialState: FavoritesState = {
    items: [],
    isLoaded: false,
};

const favoritesSlice = createSlice({
    name: 'favorites',
    initialState,
    reducers: {
        toggleFavorite: (state, action: PayloadAction<Recipe>) => {
            const recipe = action.payload;
            const index = state.items.findIndex((item) => item.id === recipe.id);

            if (index !== -1) {
                // Если уже есть — удаляем
                state.items.splice(index, 1);
            } else {
                // Если нет — добавляем
                state.items.push(recipe);
            }

            // Синхронизация с LocalStorage (безопасно, т.к. действие вызывается только на клиенте)
            if (typeof window !== 'undefined') {
                localStorage.setItem('fridgewise_favorites', JSON.stringify(state.items));
            }
        },

        loadFavorites: (state) => {
            if (typeof window !== 'undefined') {
                const stored = localStorage.getItem('fridgewise_favorites');
                if (stored) {
                    try {
                        state.items = JSON.parse(stored);
                    } catch (e) {
                        console.error('Failed to parse favorites from localStorage', e);
                    }
                }
                state.isLoaded = true;
            }
        },
    },
});

export const { toggleFavorite, loadFavorites } = favoritesSlice.actions;
export default favoritesSlice.reducer;