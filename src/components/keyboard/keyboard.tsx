import React, { useEffect, useState } from 'react';
import styles from './keyboard.module.css';

const KEYS = [
    ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '-', '=', 'BACKSPACE'],
    ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P', '[', ']'],
    ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', ';', "'"],
    ['Z', 'X', 'C', 'V', 'B', 'N', 'M', ',', '.', '/'],
    ['SPACE']
];

interface KeyboardProps {
    onKeyPress?: (key: string) => void;
}

export const Keyboard: React.FC<KeyboardProps> = ({ onKeyPress }) => {
    const [activeKey, setActiveKey] = useState<string | null>(null);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            const key = e.key.toUpperCase();
            if (key === ' ') setActiveKey('SPACE');
            else setActiveKey(key);

            // Do NOT call onKeyPress here, let Typewriter handle physical keys
        };

        const handleKeyUp = () => {
            setActiveKey(null);
        };

        window.addEventListener('keydown', handleKeyDown);
        window.addEventListener('keyup', handleKeyUp);

        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            window.removeEventListener('keyup', handleKeyUp);
        };
    }, []);

    const handleKeyClick = (char: string) => {
        if (!onKeyPress) return;

        // Simulate key press for logic
        if (char === 'SPACE') onKeyPress(' ');
        else if (char === 'BACKSPACE') onKeyPress('Backspace');
        else onKeyPress(char);

        // Visual feedback for click
        setActiveKey(char);
        setTimeout(() => setActiveKey(null), 100);
    };

    return (
        <div className={styles.board}>
            {KEYS.map((row, rowIndex) => (
                <div key={rowIndex} className={styles.row}>
                    {row.map((char) => (
                        <div
                            key={char}
                            className={`
                                ${styles.keyWrapper}
                                ${char === 'SPACE' ? styles.spaceKeyWrapper : ''}
                                ${char === 'BACKSPACE' ? styles.backspaceKeyWrapper : ''}
                            `}
                            onClick={() => handleKeyClick(char)}
                        >
                            <div
                                className={`
                  ${styles.key} 
                  ${activeKey === char ? styles.active : ''}
                  ${char === 'SPACE' ? styles.spaceKey : ''}
                  ${char === 'BACKSPACE' ? styles.backspaceKey : ''}
                `}
                            >
                                <div className={styles.keyFace}>
                                    <span>
                                        {char === 'SPACE' ? '' : char === 'BACKSPACE' ? '←' : char}
                                    </span>
                                </div>
                            </div>
                            <div className={styles.keyStem}></div>
                        </div>
                    ))}
                </div>
            ))}
        </div>
    );
};
