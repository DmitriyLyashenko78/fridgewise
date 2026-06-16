// src/lib/labelTranslations.ts

// Перевод типов кухни
export const CUISINE_TRANSLATIONS: Record<string, string> = {
    italian: 'Итальянская',
    mexican: 'Мексиканская',
    chinese: 'Китайская',
    japanese: 'Японская',
    indian: 'Индийская',
    french: 'Французская',
    mediterranean: 'Средиземноморская',
    american: 'Американская',
    thai: 'Тайская',
    korean: 'Корейская',
    greek: 'Греческая',
    spanish: 'Испанская',
    german: 'Немецкая',
    british: 'Британская',
    vietnamese: 'Вьетнамская',
    caribbean: 'Карибская',
    southern: 'Южная',
    nordic: 'Скандинавская',
    'central europe': 'Центрально-европейская', // <-- Добавлено
};

// Перевод типов блюд
export const DISH_TYPE_TRANSLATIONS: Record<string, string> = {
    'main course': 'Основное блюдо',
    'side dish': 'Гарнир',
    dessert: 'Десерт',
    appetizer: 'Закуска',
    salad: 'Салат',
    bread: 'Хлеб',
    breakfast: 'Завтрак',
    soup: 'Суп',
    beverage: 'Напиток',
    sauce: 'Соус',
    marinade: 'Маринад',
    fingerfood: 'Фингерфуд',
    snacks: 'Снеки',
    drinks: 'Напитки',
};

// Перевод диет и особенностей
export const DIET_TRANSLATIONS: Record<string, string> = {
    balanced: 'Сбалансированное',
    'high-fiber': 'Много клетчатки',
    'high-protein': 'Много белка',
    'low-carb': 'Мало углеводов',
    'low-fat': 'Мало жиров',
    'low-sodium': 'Мало соли',
    'sugar-conscious': 'Без сахара',
    'vegetarian': 'Вегетарианское',
    vegan: 'Веганское',
    'pescatarian': 'Пескетарианское',
    'paleo': 'Палео',
    'keto-friendly': 'Кето',
    'whole30': 'Whole30',
    'alcohol-free': 'Без алкоголя',
    'immuno-supportive': 'Для иммунитета',
};

export function translateCuisine(type: string): string {
    return CUISINE_TRANSLATIONS[type.toLowerCase()] || type;
}

export function translateDishType(type: string): string {
    return DISH_TYPE_TRANSLATIONS[type.toLowerCase()] || type;
}

export function translateDiet(label: string): string {
    return DIET_TRANSLATIONS[label.toLowerCase()] || label;
}