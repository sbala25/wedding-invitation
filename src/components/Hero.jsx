import React from 'react';
import { motion } from 'framer-motion';
import { IMAGES } from '../assets/images';
import '../styles/components/_hero.scss';

const Hero = () => {
    return (
        <section className="hero" id="home">
            <div className="hero-background">
                <img src={IMAGES.heroBg} alt="Wedding Background" />
                <div className="overlay"></div>
            </div>

            <motion.div
                className="hero-content"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
            >
                <motion.p
                    className="subtitle"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5, duration: 1 }}
                >
                    Subho Bibaho
                </motion.p>

                <motion.h1
                    className="couple-names"
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.8, duration: 1 }}
                >
                    Souvik & Anwesha
                </motion.h1>

                <motion.div
                    className="date-location"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.2, duration: 1 }}
                >
                    <p>October 24, 2026</p>
                    <span className="separator">•</span>
                    <p>The Grand Garden, Kolkata</p>
                </motion.div>


            </motion.div>

            <motion.div
                className="scroll-indicator"
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
            >
                <span>↓</span>
            </motion.div>
        </section>
    );
};

export default Hero;
