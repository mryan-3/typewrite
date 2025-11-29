import React from 'react';
import type { SoundProfile } from '../../hooks/use-audio';
import styles from './lever.module.css';

interface LeverProps {
    currentProfile: SoundProfile;
    onChange: (profile: SoundProfile) => void;
}

const PROFILES: { id: SoundProfile; label: string }[] = [
    { id: 'standard', label: 'STD' },
    { id: 'deep', label: 'HVY' },
    { id: 'electric', label: 'ELEC' },
    { id: 'toy', label: 'TOY' }
];

export const Lever: React.FC<LeverProps> = ({ currentProfile, onChange }) => {
    const currentIndex = PROFILES.findIndex(p => p.id === currentProfile);

    const handleToggle = () => {
        const nextIndex = (currentIndex + 1) % PROFILES.length;
        onChange(PROFILES[nextIndex].id);
    };

    return (
        <div className={styles.container}>
            <div className={styles.label}>AUDIO</div>
            <div className={styles.track} onClick={handleToggle}>
                <div
                    className={styles.knob}
                    style={{
                        transform: `translateY(${currentIndex * 30}px)`
                    }}
                >
                    <div className={styles.knobHandle}></div>
                </div>
                {PROFILES.map((p, i) => (
                    <div
                        key={p.id}
                        className={`${styles.mark} ${i === currentIndex ? styles.active : ''}`}
                        style={{ top: i * 30 + 10 }}
                    >
                        {p.label}
                    </div>
                ))}
            </div>
        </div>
    );
};
