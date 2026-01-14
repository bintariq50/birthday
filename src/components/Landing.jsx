import { motion } from 'framer-motion';
import duduLanding from '../assets/dudu-landing-v2.png';

export default function Landing({ onStart }) {
    return (
        <motion.div
            className="h-screen w-full flex flex-col items-center justify-center bg-brand-dark text-center cursor-pointer relative overflow-hidden"
            onClick={onStart}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 1.5 } }}
        >
            {/* Decorative Floating Hearts */}
            {[...Array(6)].map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute text-brand-accent/20 pointer-events-none"
                    initial={{
                        x: Math.random() * (window.innerWidth || 1000),
                        y: window.innerHeight || 800,
                        scale: 0.5 + Math.random() * 0.5,
                        opacity: 0
                    }}
                    animate={{
                        y: -100,
                        opacity: [0, 1, 0],
                        rotate: [0, 10, -10, 0]
                    }}
                    transition={{
                        duration: 10 + Math.random() * 10,
                        repeat: Infinity,
                        delay: Math.random() * 10,
                        ease: "linear"
                    }}
                    style={{ fontSize: `${20 + Math.random() * 40}px` }}
                >
                    ♥
                </motion.div>
            ))}

            <div className="space-y-6 flex flex-col items-center z-10">
                <motion.img
                    src={duduLanding}
                    alt="Cute Bears"
                    className="w-48 md:w-64 drop-shadow-lg mb-4"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1, y: [0, -10, 0] }}
                    transition={{
                        opacity: { duration: 1 },
                        scale: { duration: 1 },
                        y: { duration: 4, repeat: Infinity, ease: "easeInOut" }
                    }}
                />

                <motion.h1
                    className="text-2xl md:text-3xl font-light tracking-wide text-brand-light"
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                >
                    Hey...
                </motion.h1>

                <motion.p
                    className="text-lg text-brand-light/70 font-light"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.5, duration: 1 }}
                >
                    wear your headphones 🎧
                </motion.p>
            </div>

            <motion.div
                className="absolute bottom-10 text-xs text-brand-light/30 uppercase tracking-widest z-10"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 3, duration: 1 }}
            >
                Tap anywhere to begin
            </motion.div>
        </motion.div>
    );
}
