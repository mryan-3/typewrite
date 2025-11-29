import { useState, useCallback } from 'react';

export const useTypewriter = () => {
    const [text, setText] = useState<string>('');

    const addChar = useCallback((char: string) => {
        setText(prev => prev + char);
    }, []);

    const backspace = useCallback(() => {
        setText(prev => prev.slice(0, -1));
    }, []);

    const enter = useCallback(() => {
        setText(prev => prev + '\n');
    }, []);

    const reset = useCallback(() => {
        setText('');
    }, []);

    return {
        text,
        addChar,
        backspace,
        enter,
        reset
    };
};
