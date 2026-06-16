// src/lib/ingredientParser.ts
import { INGREDIENT_TRANSLATIONS } from './ingredientTranslations';

// Сортируем ключи словаря по длине (от длинных к коротким) для приоритетного поиска
const sortedDictionaryKeys = Object.keys(INGREDIENT_TRANSLATIONS).sort(
    (a, b) => b.length - a.length
);

export interface ParsedIngredient {
    enName: string; // Для надежного сравнения с кладовой
    name: string;   // Для красивого отображения (русский или очищенный английский)
}

export function extractAndTranslateIngredient(line: string): ParsedIngredient {
    // 1. Приводим к нижнему регистру и убираем звездочки/тире
    const cleanLine = line.replace(/[*\-]+/g, '').trim().toLowerCase();

    // 2. Ищем совпадение с ключами нашего словаря
    for (const key of sortedDictionaryKeys) {
        if (cleanLine.includes(key)) {
            return {
                enName: key,
                name: INGREDIENT_TRANSLATIONS[key],
            };
        }
    }

    // 3. FALLBACK: Если ключевое слово не найдено, агрессивно чистим строку
    const fallbackClean = cleanLine
        // Удаляем числа и дроби в начале (1, 1/2, 1/8 - 1/4)
        .replace(/^[\d\s./-]+/, '')
        // Удаляем единицы измерения (добавили gram, milliliters, quart, pinch, dash)
        .replace(/\b(tbsp|tsp|tablespoon|tablespoons|teaspoon|teaspoons|cup|cups|pound|lb|oz|g|gram|grams|ml|milliliters|quart|quarts|kg|inch|inches|pinch|dash)\b/g, '')
        // Удаляем всё в скобках (adjust to taste, optional)
        .replace(/\([^)]*\)/g, '')
        // АГРЕССИВНАЯ ОЧИСТКА: отрезаем всё после первой запятой (убирает "sliced, for garnish", "warmed with...", "cut into thin slices")
        .replace(/,.*$/, '')
        // Убираем двойные пробелы
        .replace(/\s+/g, ' ')
        .trim();

    return {
        enName: fallbackClean,
        // Делаем первую букву заглавной для красоты
        name: fallbackClean.charAt(0).toUpperCase() + fallbackClean.slice(1),
    };
}

/**
 * Проверяет, содержится ли продукт из кладовой в названии ингредиента
 */
export function ingredientMatches(
    ingredientEnName: string,
    productEnName: string
): boolean {
    const ing = ingredientEnName.toLowerCase();
    const prod = productEnName.toLowerCase();

    return ing === prod || ing.includes(prod) || prod.includes(ing);
}