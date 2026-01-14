import { useRef, useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

import music from '../assets/music.mp3';

export default function AudioPlayer({ isPlaying }) {
    const audioRef = useRef(null);
    const [isMuted, setIsMuted] = useState(false);
    const [volume, setVolume] = useState(0.2); // Start low

    useEffect(() => {
        if (isPlaying && audioRef.current) {
            audioRef.current.src = music;
            audioRef.current.play().catch(e => console.log("Autoplay prevented or file missing", e));
        }
    }, [isPlaying]);

    const toggleMute = () => {
        if (audioRef.current) {
            audioRef.current.muted = !isMuted;
            setIsMuted(!isMuted);
        }
    };

    if (!isPlaying) return null;

    return (
        <div className="fixed top-4 right-4 z-50 text-brand-light/50 hover:text-brand-light transition-colors pointer-events-auto cursor-pointer" onClick={toggleMute}>
            {isMuted ? <VolumeX size={24} /> : <Volume2 size={24} />}
            <audio ref={audioRef} loop muted={isMuted} volume={volume} />
        </div>
    );
}
