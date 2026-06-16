// src/lib/store.ts
import { configureStore } from '@reduxjs/toolkit';
import pantryReducer from '@/features/pantry/pantrySlice';
import favoritesReducer from '@/features/favorites/favoritesSlice'; // <-- Новый импорт
import { recipesApi } from '@/features/recipes/recipesApi';

export const makeStore = () => {
    return configureStore({
        reducer: {
            pantry: pantryReducer,
            favorites: favoritesReducer, // <-- Добавляем сюда
            [recipesApi.reducerPath]: recipesApi.reducer,
        },
        middleware: (getDefaultMiddleware) =>
            getDefaultMiddleware({
                serializableCheck: false,
            }).concat(recipesApi.middleware),
    });
};

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];