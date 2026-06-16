
import styles from './RecipeCardSkeleton.module.css';

export function RecipeCardSkeleton() {
    return (
        <div className={styles.skeleton}>
            <div className={styles.imagePlaceholder} />
            <div className={styles.content}>
                <div className={styles.titlePlaceholder} />
                <div className={styles.metaPlaceholder}>
                    <div className={styles.metaItem} />
                    <div className={styles.metaItem} />
                    <div className={styles.metaItem} />
                </div>
                <div className={styles.textPlaceholder} />
                <div className={styles.textPlaceholderShort} />
            </div>
        </div>
    );
}