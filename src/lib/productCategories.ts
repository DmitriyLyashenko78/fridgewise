
export interface Product {
    id: string;
    name: string;
    enName: string; // Английское название для API
}

export interface ProductCategory {
    id: string;
    name: string;
    icon: string;
    products: Product[];
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
    {
        id: 'meat',
        name: 'Мясо и птица',
        icon: '🥩',
        products: [
            { id: 'chicken_breast', name: 'Куриная грудка', enName: 'chicken breast' },
            { id: 'chicken_thighs', name: 'Куриные бедра', enName: 'chicken thighs' },
            { id: 'beef', name: 'Говядина', enName: 'beef' },
            { id: 'pork', name: 'Свинина', enName: 'pork' },
            { id: 'turkey', name: 'Индейка', enName: 'turkey' },
            { id: 'mince', name: 'Фарш', enName: 'minced meat' },
        ],
    },
    {
        id: 'fish',
        name: 'Рыба и морепродукты',
        icon: '🐟',
        products: [
            { id: 'salmon', name: 'Лосось', enName: 'salmon' },
            { id: 'tuna', name: 'Тунец', enName: 'tuna' },
            { id: 'cod', name: 'Треска', enName: 'cod' },
            { id: 'shrimp', name: 'Креветки', enName: 'shrimp' },
            { id: 'squid', name: 'Кальмар', enName: 'squid' },
            { id: 'trout', name: 'Форель', enName: 'trout' },
        ],
    },
    {
        id: 'dairy',
        name: 'Молочные и яйца',
        icon: '🥚',
        products: [
            { id: 'eggs', name: 'Яйца', enName: 'eggs' },
            { id: 'milk', name: 'Молоко', enName: 'milk' },
            { id: 'cream', name: 'Сливки', enName: 'cream' },
            { id: 'butter', name: 'Сливочное масло', enName: 'butter' },
            { id: 'yogurt', name: 'Йогурт', enName: 'yogurt' },
            { id: 'kefir', name: 'Кефир', enName: 'kefir' },
            { id: 'cheese_hard', name: 'Сыр твердый', enName: 'hard cheese' },
            { id: 'cheese_soft', name: 'Сыр мягкий', enName: 'soft cheese' },
            { id: 'cottage_cheese', name: 'Творог', enName: 'cottage cheese' },
            { id: 'sour_cream', name: 'Сметана', enName: 'sour cream' },
        ],
    },
    {
        id: 'vegetables',
        name: 'Овощи',
        icon: '',
        products: [
            { id: 'onion', name: 'Лук репчатый', enName: 'onion' },
            { id: 'garlic', name: 'Чеснок', enName: 'garlic' },
            { id: 'carrot', name: 'Морковь', enName: 'carrot' },
            { id: 'potato', name: 'Картофель', enName: 'potato' },
            { id: 'tomatoes', name: 'Помидоры', enName: 'tomatoes' },
            { id: 'cucumber', name: 'Огурцы', enName: 'cucumbers' },
            { id: 'cabbage', name: 'Капуста', enName: 'cabbage' },
            { id: 'broccoli', name: 'Брокколи', enName: 'broccoli' },
            { id: 'spinach', name: 'Шпинат', enName: 'spinach' },
            { id: 'bell_pepper', name: 'Сладкий перец', enName: 'bell pepper' },
            { id: 'zucchini', name: 'Кабачки', enName: 'zucchini' },
            { id: 'eggplant', name: 'Баклажаны', enName: 'eggplant' },
            { id: 'beet', name: 'Свекла', enName: 'beetroot' },
        ],
    },
    {
        id: 'fruits',
        name: 'Фрукты и ягоды',
        icon: '🍎',
        products: [
            { id: 'apples', name: 'Яблоки', enName: 'apples' },
            { id: 'bananas', name: 'Бананы', enName: 'bananas' },
            { id: 'lemon', name: 'Лимоны', enName: 'lemons' },
            { id: 'oranges', name: 'Апельсины', enName: 'oranges' },
            { id: 'berries', name: 'Ягоды микс', enName: 'mixed berries' },
            { id: 'strawberry', name: 'Клубника', enName: 'strawberries' },
            { id: 'grapes', name: 'Виноград', enName: 'grapes' },
        ],
    },
    {
        id: 'grains',
        name: 'Крупы и макароны',
        icon: '🌾',
        products: [
            { id: 'rice', name: 'Рис', enName: 'rice' },
            { id: 'buckwheat', name: 'Гречка', enName: 'buckwheat' },
            { id: 'pasta', name: 'Макароны', enName: 'pasta' },
            { id: 'oats', name: 'Овсянка', enName: 'oats' },
            { id: 'millet', name: 'Пшено', enName: 'millet' },
            { id: 'bulgur', name: 'Булгур', enName: 'bulgur' },
            { id: 'noodles', name: 'Лапша', enName: 'noodles' },
        ],
    },
    {
        id: 'bakery',
        name: 'Хлеб и выпечка',
        icon: '🍞',
        products: [
            { id: 'bread_white', name: 'Хлеб белый', enName: 'white bread' },
            { id: 'bread_black', name: 'Хлеб черный', enName: 'rye bread' },
            { id: 'lavash', name: 'Лаваш', enName: 'lavash' },
            { id: 'tortilla', name: 'Тортилья', enName: 'tortilla' },
            { id: 'buns', name: 'Булочки', enName: 'buns' },
        ],
    },
    {
        id: 'spices',
        name: 'Специи и соусы',
        icon: '🧂',
        products: [
            { id: 'salt', name: 'Соль', enName: 'salt' },
            { id: 'black_pepper', name: 'Перец черный', enName: 'black pepper' },
            { id: 'olive_oil', name: 'Оливковое масло', enName: 'olive oil' },
            { id: 'soy_sauce', name: 'Соевый соус', enName: 'soy sauce' },
            { id: 'vinegar', name: 'Уксус', enName: 'vinegar' },
            { id: 'mayonnaise', name: 'Майонез', enName: 'mayonnaise' },
            { id: 'ketchup', name: 'Кетчуп', enName: 'ketchup' },
            { id: 'mustard', name: 'Горчица', enName: 'mustard' },
        ],
    },
    {
        id: 'nuts',
        name: 'Орехи и бобовые',
        icon: '🥜',
        products: [
            { id: 'walnut', name: 'Грецкий орех', enName: 'walnuts' },
            { id: 'almond', name: 'Миндаль', enName: 'almonds' },
            { id: 'peanuts', name: 'Арахис', enName: 'peanuts' },
            { id: 'lentils', name: 'Чечевица', enName: 'lentils' },
            { id: 'beans', name: 'Фасоль', enName: 'beans' },
            { id: 'chickpeas', name: 'Нут', enName: 'chickpeas' },
        ],
    },
];