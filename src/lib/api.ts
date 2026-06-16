
import { fetchBaseQuery, type BaseQueryFn, type FetchArgs, type FetchBaseQueryError } from '@reduxjs/toolkit/query/react';

// Базовый URL Edamam Recipe Search API v2
const EDAMAM_BASE_URL = 'https://api.edamam.com/api/recipes/v2';

// Получаем ключи из переменных окружения
const EDAMAM_APP_ID = process.env.NEXT_PUBLIC_EDAMAM_APP_ID;
const EDAMAM_APP_KEY = process.env.NEXT_PUBLIC_EDAMAM_APP_KEY;

// Проверяем, что ключи определены
if (!EDAMAM_APP_ID || !EDAMAM_APP_KEY) {
    throw new Error(
        'Edamam API credentials are not set. Please check your .env.local file.'
    );
}

export const baseQuery = fetchBaseQuery({
    baseUrl: EDAMAM_BASE_URL,
    prepareHeaders: (headers) => {
        headers.set('Content-Type', 'application/json');
        return headers;
    },
});

// Кастомная обертка, которая автоматически добавляет app_id и app_key
export const edamamBaseQuery: BaseQueryFn<
    string | FetchArgs,
    unknown,
    FetchBaseQueryError
> = async (args, api, extraOptions) => {
    // Если args это строка (просто URL), превращаем её в объект
    const fetchArgs = typeof args === 'string' ? { url: args } : args;

    // Добавляем параметры Edamam к существующим params (если они есть)
    const result = await baseQuery(
        {
            ...fetchArgs,
            params: {
                ...fetchArgs.params,
                app_id: EDAMAM_APP_ID,
                app_key: EDAMAM_APP_KEY,
                type: 'public', // Тип приложения Edamam
            },
        },
        api,
        extraOptions
    );

    return result;
};