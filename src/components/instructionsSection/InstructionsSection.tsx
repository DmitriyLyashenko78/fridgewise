// components/InstructionsSection/InstructionsSection.tsx
import React from 'react';
import styles from '@/app/recipe/[id]/page.module.css';

interface InstructionsSectionProps {
    url?: string;
}

export const InstructionsSection: React.FC<InstructionsSectionProps> = React.memo(({ url }) => {
    return (
        <section className={styles.instructionsSection}>
            <h2 className={styles.sectionTitle}>Приготовление</h2>
            {url ? (
                <div className={styles.instructionsContent}>
                    <p className={styles.instructionsText}>
                        Подробные пошаговые инструкции доступны на сайте автора рецепта.
                        Там вы найдёте все секреты приготовления, фото и советы от шефа.
                    </p>
                    <a href={url} target="_blank" rel="noopener noreferrer" className={styles.externalLink}>
                        <span>Открыть полный рецепт с инструкциями</span>
                        <span className={styles.linkArrow}>→</span>
                    </a>
                    <p className={styles.instructionsNote}>
                        💡 Ссылка откроется в новой вкладке. Вы вернётесь к нам, когда закроете её.
                    </p>
                </div>
            ) : (
                <div className={styles.instructionsContent}>
                    <p className={styles.instructionsText}>К сожалению, инструкции для этого рецепта недоступны.</p>
                </div>
            )}
        </section>
    );
});

InstructionsSection.displayName = 'InstructionsSection';