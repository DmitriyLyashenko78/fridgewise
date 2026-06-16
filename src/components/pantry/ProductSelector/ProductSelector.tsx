// src/components/pantry/ProductSelector/ProductSelector.tsx
'use client';

import { useState, useEffect } from 'react';
import { PRODUCT_CATEGORIES, type Product } from '@/lib/productCategories';
import { useAppDispatch, useAppSelector } from '@/lib/hooks/hooks';
import { addProduct, removeProduct } from '@/features/pantry/pantrySlice';
import { getConflictingIds } from '@/lib/dietaryRules';
import styles from './ProductSelector.module.css';

export function ProductSelector() {
    const [activeCategoryId, setActiveCategoryId] = useState(PRODUCT_CATEGORIES[0].id);

    const dispatch = useAppDispatch();
    const selectedProducts = useAppSelector((state) => state.pantry.selectedProducts);
    const activeDietaryFilter = useAppSelector((state) => state.pantry.activeDietaryFilter);

    const activeCategory = PRODUCT_CATEGORIES.find((cat) => cat.id === activeCategoryId);

    // Получаем список конфликтующих ID для текущего фильтра
    const conflictingIds = getConflictingIds(activeDietaryFilter);

    // ✅ Эффект срабатывает при изменении фильтра или списка выбранных продуктов
    // Удаляем из кладовой все продукты, которые конфликтуют с текущим фильтром
    useEffect(() => {
        if (conflictingIds.length === 0) return;

        selectedProducts.forEach((product) => {
            if (conflictingIds.includes(product.id)) {
                dispatch(removeProduct(product.id));
            }
        });
    }, [activeDietaryFilter, conflictingIds, selectedProducts, dispatch]);

    const handleProductClick = (product: Product) => {
        const isSelected = selectedProducts.some((p) => p.id === product.id);

        if (isSelected) {
            dispatch(removeProduct(product.id));
        } else {
            dispatch(addProduct(product));
        }
    };

    return (
        <div className={styles.container}>
            <div className={styles.tabsContainer}>
                {PRODUCT_CATEGORIES.map((category) => (
                    <button
                        key={category.id}
                        onClick={() => setActiveCategoryId(category.id)}
                        className={`${styles.tab} ${activeCategoryId === category.id ? styles.tabActive : ''}`}
                    >
                        <span className={styles.tabIcon}>{category.icon}</span>
                        <span className={styles.tabName}>{category.name}</span>
                    </button>
                ))}
            </div>

            <div className={styles.productsGrid}>
                {activeCategory?.products.map((product) => {
                    const isSelected = selectedProducts.some((p) => p.id === product.id);
                    const isDisabled = conflictingIds.includes(product.id);

                    return (
                        <button
                            key={product.id}
                            onClick={() => !isDisabled && handleProductClick(product)}
                            disabled={isDisabled}
                            className={`${styles.productCard} ${isSelected ? styles.productCardSelected : ''} ${isDisabled ? styles.productCardDisabled : ''}`}
                            title={isDisabled ? 'Этот продукт несовместим с выбранным фильтром' : ''}
                        >
                            <span className={styles.productName}>{product.name}</span>
                            {isSelected && !isDisabled && <span className={styles.checkmark}>✓</span>}
                            {isDisabled && <span className={styles.disabledIcon}>🚫</span>}
                        </button>
                    );
                })}
            </div>
        </div>
    );
}