import { useEffect, useState } from 'react';
import { Paper } from '../paper/paper';
import { Keyboard } from '../keyboard/keyboard';
import { Lever } from '../lever/lever';
import { useTypewriter } from '../../hooks/use-typewriter';
import { useAudio } from '../../hooks/use-audio';
import { generatePDF } from '../../utils/pdf-generator';
import styles from './typewriter.module.css';

export const Typewriter = () => {
    const { text, addChar, backspace, enter } = useTypewriter();
    const { playClick, playDing, profile, setProfile } = useAudio();
    const [title, setTitle] = useState('Title Here');
    const [isEditingTitle, setIsEditingTitle] = useState(false);

    const handleKeyPress = (key: string) => {
        if (isEditingTitle) return; // Don't type on paper if editing title

        // Map the key from our visual keyboard or physical keyboard
        if (key === 'Backspace') {
            playClick();
            backspace();
        } else if (key === 'Enter') {
            playDing();
            enter();
        } else if (key === 'Space' || key === ' ') {
            playClick();
            addChar(' ');
        } else if (key.length === 1) { // Allow all single char keys
            playClick();
            addChar(key);
        }
    };

    const handleFinish = () => {
        generatePDF(text, title);
    };

    // Listen for physical keyboard events at the top level
    useEffect(() => {
        const onKeyDown = (e: KeyboardEvent) => {
            if (isEditingTitle) return;

            // Prevent default for some keys if needed
            if (e.key === 'Backspace' || e.key === ' ') {
                e.preventDefault();
            }
            handleKeyPress(e.key);
        };

        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [addChar, backspace, enter, playClick, playDing, isEditingTitle]); // Added audio deps

    return (
        <div className={styles.scene}>
            <div className={styles.chassis}>
                <Lever currentProfile={profile} onChange={setProfile} />

                <div className={styles.topHousing}>
                    <div className={styles.brandPlate}>
                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            onFocus={() => setIsEditingTitle(true)}
                            onBlur={() => setIsEditingTitle(false)}
                            className={styles.titleInput}
                            maxLength={20}
                        />
                    </div>
                    <button className={styles.finishButton} onClick={handleFinish}>
                        FINISH & PRINT
                    </button>
                </div>

                <Paper text={text} />

                <div className={styles.body}>
                    <div className={styles.ribbonCover}></div>
                    <Keyboard onKeyPress={handleKeyPress} />
                </div>
            </div>
        </div>
    );
};
