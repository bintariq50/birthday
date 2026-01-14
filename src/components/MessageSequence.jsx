import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { messages } from '../data/messages';

export default function MessageSequence({ onComplete }) {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        if (index < messages.length) {
            const timer = setTimeout(() => {
                setIndex((prev) => prev + 1);
            }, 4000); // 4 seconds per message
            return () => clearTimeout(timer);
        } else {
            // Allow the last message to fade out before completing
            const timer = setTimeout(() => {
                onComplete();
            }, 1000);
            return () => clearTimeout(timer);
        }
    }, [index, onComplete]);

    return (
        <div className="h-screen w-full flex items-center justify-center bg-brand-dark px-4">
            <AnimatePresence mode="wait">
                {index < messages.length && (
                    <motion.div
                        key={index}
                        className="text-xl md:text-3xl text-brand-light font-light text-center leading-relaxed max-w-2xl"
                        initial={{ opacity: 0, scale: 0.95, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 1.05, filter: "blur(4px)" }}
                        transition={{ duration: 1.2, ease: "easeInOut" }}
                    >
                        {messages[index]}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
