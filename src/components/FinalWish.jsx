import { motion } from 'framer-motion';
import duduFinal from '../assets/dudu-final-v2.png';

export default function FinalWish() {
    return (
        <div className="h-screen w-full flex flex-col items-center justify-center bg-brand-dark px-6 text-center relative overflow-hidden">
            {/* Confetti/Hearts Background */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                {[...Array(15)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute text-brand-gold/30"
                        initial={{
                            top: -20,
                            left: `${Math.random() * 100}%`,
                            rotate: 0,
                            scale: 0
                        }}
                        animate={{
                            top: '120%',
                            rotate: 360,
                            scale: [0, 1, 0]
                        }}
                        transition={{
                            duration: 5 + Math.random() * 5,
                            repeat: Infinity,
                            delay: Math.random() * 5,
                            ease: "linear"
                        }}
                        style={{ fontSize: `${10 + Math.random() * 20}px` }}
                    >
                        {['🎉', '✨', '♥', '🌸'][Math.floor(Math.random() * 4)]}
                    </motion.div>
                ))}
            </div>

            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 2, ease: "easeOut" }}
                className="space-y-8 max-w-lg z-10 flex flex-col items-center"
            >
                <motion.img
                    src={duduFinal}
                    alt="Celebration Bears"
                    className="w-56 md:w-72 drop-shadow-2xl"
                    initial={{ scale: 0, rotate: -10 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{
                        type: "spring",
                        stiffness: 260,
                        damping: 20,
                        delay: 0.5
                    }}
                />

                <motion.h2
                    className="text-4xl md:text-5xl font-light text-brand-gold tracking-tight"
                    animate={{ textShadow: ["0 0 10px rgba(251, 191, 36, 0.2)", "0 0 20px rgba(251, 191, 36, 0.5)", "0 0 10px rgba(251, 191, 36, 0.2)"] }}
                    transition={{ duration: 4, repeat: Infinity }}
                >
                    Happy Birthday Fatima !!!
                </motion.h2>

                <motion.div
                    className="space-y-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2, duration: 1.5 }}
                >
                    <p className="text-xl md:text-2xl text-brand-light font-light leading-relaxed">
                        I hope today feels as special as the energy you bring into the world.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 4, duration: 2 }}
                    className="text-brand-accent/50 text-2xl"
                >
                    ♥
                </motion.div>
            </motion.div>
        </div>
    );
}
