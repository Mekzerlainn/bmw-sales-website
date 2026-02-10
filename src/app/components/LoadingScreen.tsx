import { motion, AnimatePresence } from 'motion/react';
import { useEffect, useState } from 'react';

interface LoadingScreenProps {
    onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const duration = 2000; // 2 seconds
        const interval = 20; // Update every 20ms
        const steps = duration / interval;
        const increment = 100 / steps;

        const timer = setInterval(() => {
            setProgress((prev) => {
                const next = prev + increment;
                if (next >= 100) {
                    clearInterval(timer);
                    setTimeout(onComplete, 300);
                    return 100;
                }
                return next;
            });
        }, interval);

        return () => clearInterval(timer);
    }, [onComplete]);

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="fixed inset-0 z-[100] bg-[#0A0A0A] flex items-center justify-center"
            >
                <div className="text-center">
                    {/* BMW Logo */}
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.5 }}
                        className="flex items-center justify-center w-24 h-24 rounded-full border-2 border-transparent bg-white overflow-hidden mb-8 mx-auto"
                    >
                        <img
                            src="https://upload.wikimedia.org/wikipedia/commons/4/44/BMW.svg"
                            alt="BMW Logo"
                            className="w-full h-full object-cover"
                        />
                    </motion.div>

                    {/* Loading Bar */}
                    <div className="w-64 h-1 bg-white/10 overflow-hidden">
                        <motion.div
                            className="h-full bg-gradient-to-r from-[#0066B2] to-[#00D4FF]"
                            style={{ width: `${progress}%` }}
                            transition={{ duration: 0.1 }}
                        />
                    </div>

                    {/* Loading Text */}
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="mt-6 text-white/50 tracking-widest"
                        style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 500, fontSize: '12px' }}
                    >
                        DENEYİM YÜKLENİYOR
                    </motion.p>
                </div>
            </motion.div>
        </AnimatePresence>
    );
}
