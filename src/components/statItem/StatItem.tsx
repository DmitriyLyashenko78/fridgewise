
import React from 'react';
import styles from '@/app/recipe/[id]/page.module.css';

interface StatItemProps {
    number: number;
    label: string;
}

export const StatItem: React.FC<StatItemProps> = React.memo(({ number, label }) => {
    return (
        <div className={styles.statItem}>
            <span className={styles.statNumber}>{number}</span>
            <span className={styles.statLabel}>{label}</span>
        </div>
    );
});

StatItem.displayName = 'StatItem';