# FridgeWise - Архитектура проекта

Кулинарный помощник: находите рецепты на основе того, что есть в холодильнике.

## Стек технологий

- Next.js 15 (App Router)
- React 19
- TypeScript
- Redux Toolkit + RTK Query
- CSS Modules (без Tailwind)
- pnpm (менеджер пакетов)

---

## Структура проекта
src/
app/ # Next.js App Router (страницы)
page.tsx # Главная (поиск рецептов)
recipe/[id]/page.tsx # Детальная страница рецепта
pantry/page.tsx # Управление кладовой (опционально)
favorites/page.tsx # Избранные рецепты (опционально)
layout.tsx # Общий макет (header, navigation)
loading.tsx # Глобальный loading skeleton
error.tsx # Глобальная страница ошибки
globals.css # Глобальные стили, CSS-переменные
components/ # Переиспользуемые UI-компоненты
ui/ # Атомарные элементы
Button.tsx
Button.module.css
FilterSlider.tsx
FilterCheckbox.tsx
pantry/ # Ввод ингредиентов, теги
IngredientInput.tsx
IngredientInput.module.css
recipe/ # Карточки рецептов, фильтры
RecipeGrid.tsx
RecipeCard.tsx
RecipeCard.module.css
MissingIngredients.tsx
RecipeHeader.tsx
IngredientList.tsx
StepList.tsx
NutritionInfo.tsx
PortionCalculator.tsx
features/ # Бизнес-логика + работа с данными
pantry/ # Состояние кладовой
pantrySlice.ts
pantrySelectors.ts
recipes/ # RTK Query сервис
recipesApi.ts
mockData.ts
recipesSelectors.ts
favorites/ # Избранные рецепты
favoritesSlice.ts
lib/ # Конфигурация
store.ts # Redux Store
providers.tsx # Redux Provider для Next.js
hooks.ts # Типизированные хуки
api.ts # Базовая настройка RTK Query
constants.ts # Константы
types/ # TypeScript интерфейсы
recipe.ts # Recipe, Nutrition, Equipment
ingredient.ts # Ingredient
styles/ # (Опционально) CSS-миксины, темы

---

## Главная страница (/)

### Функционал:
- Ввод ингредиентов (теги с автодополнением)
- Фильтры (калории, время, оборудование, порции)
- Сетка карточек рецептов
- Для каждого рецепта: фото, название, время, калории, "не хватает X продуктов"

### Состояние (Redux):
```typescript
{
  pantry: {
    ingredients: ["курица", "яйца", "сыр"]
  },
  filters: {
    maxCalories: 600,
    noOven: true,
    servings: 2
  }
}

Страница рецепта (/recipe/[id])
Функционал:
Детальная информация о рецепте
Список ингредиентов с галочками (есть/нет в кладовой)
Пошаговые инструкции
Кнопка "Добавить в избранное"
Кнопка "Приготовить" (пересчет порций)
Поток данных
Пользователь вводит "курица" -> IngredientInput
Добавляет в кладовую -> pantrySlice.ingredients
Нажимает "Найти рецепты" -> recipesApi.searchRecipes()
API возвращает рецепты -> recipesApi кэширует
RecipeGrid рендерит RecipeCard для каждого рецепта
RecipeCard вычисляет missingIngredients (сравнение с pantry)
Клик на карточку -> router.push(/recipe/${id})
recipe/[id]/page.tsx -> recipesApi.getRecipeById()
API и моки
Рекомендуемый API: Edamam Recipe Search
10,000 запросов/месяц (бесплатно)
Отличная работа с калорийностью и макронутриентами
Нет нативного фильтра "без духовки" -> реализуем на фронтенде
Нет готового массива "не хватает" -> реализуем на фронтенде
Моковые данные:
Файл src/features/recipes/mockData.ts содержит реалистичные ответы API
В режиме разработки (NODE_ENV === 'development') RTK Query возвращает моки
Это экономит лимиты API на этапе разработки