import React, { useRef, useEffect } from 'react';
import styles from './paper.module.css';

interface PaperProps {
    text: string;
}

export const Paper: React.FC<PaperProps> = ({ text }) => {
    const cursorRef = useRef<HTMLSpanElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (cursorRef.current && containerRef.current) {
            const container = containerRef.current;
            const cursor = cursorRef.current;

            const containerRect = container.getBoundingClientRect();
            const cursorRect = cursor.getBoundingClientRect();

            // Check if cursor is out of view
            if (cursorRect.bottom > containerRect.bottom - 20) {
                container.scrollTop += (cursorRect.bottom - containerRect.bottom) + 20;
            } else if (cursorRect.top < containerRect.top + 20) {
                container.scrollTop -= (containerRect.top - cursorRect.top) + 20;
            }
        }
    }, [text]);

    return (
        <div className={styles.container} ref={containerRef}>
            <div className={styles.carriage} id="carriage">
                <div className={styles.paper}>
                    <div className={styles.textContent}>
                        {text}
                        <span className={styles.cursor} ref={cursorRef}>|</span>
                    </div>
                </div>
            </div>
        </div>
    );
};
