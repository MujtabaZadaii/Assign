import { useRef } from 'react';

const soundFiles = [
    '/music/asian-gong-music.mp3',
    '/music/d-a-t-t-e-b-a-y-o-meme-audiotrimmer.mp3',
    '/music/mei-mp3.mp3',
    '/music/pain-itami-o-kanjiro.mp3',
    '/music/tmph3o88c10.mp3',
    '/music/xue-hua-piao-piao_FOynuVG.mp3',
    '/music/yowai-mo-youre-weak.mp3'
];

let currentIndex = 0;

export const useSoundManager = () => {
    const audioRef = useRef(new Audio());

    const playNextSound = () => {
        try {
            const file = soundFiles[currentIndex];
            audioRef.current.src = file;
            audioRef.current.play().catch(e => console.error("Audio play failed", e));

            currentIndex = (currentIndex + 1) % soundFiles.length;
        } catch (error) {
            console.error("Error managing sound:", error);
        }
    };

    return { playNextSound };
};
