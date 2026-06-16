
import styles from './FilterSlider.module.css';

interface FilterSliderProps {
    label: string;
    value: number;
    min: number;
    max: number;
    step?: number;
    unit: string;
    onChange: (value: number) => void;
}

export function FilterSlider({
                                 label,
                                 value,
                                 min,
                                 max,
                                 step = 1,
                                 unit,
                                 onChange
                             }: FilterSliderProps) {

    // Вычисляем процент заполнения для красивого фона трека
    const percentage = ((value - min) / (max - min)) * 100;

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <span className={styles.label}>{label}</span>
                <span className={styles.value}>
          {value} <span className={styles.unit}>{unit}</span>
        </span>
            </div>

            <input
                type="range"
                min={min}
                max={max}
                step={step}
                value={value}
                onChange={(e) => onChange(Number(e.target.value))}
                className={styles.slider}
                style={{
                    // Динамически меняем фон, чтобы заполненная часть была оранжевой
                    background: `linear-gradient(to right, var(--accent) 0%, var(--accent) ${percentage}%, var(--bg-tertiary) ${percentage}%, var(--bg-tertiary) 100%)`
                }}
            />
        </div>
    );
}