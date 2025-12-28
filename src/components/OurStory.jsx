import React from 'react';
import { motion } from 'framer-motion';
import { IMAGES } from '../assets/images';
import '../styles/components/_our-story.scss';

const OurStory = () => {
    return (
        <section className="our-story" id="story">
            <div className="container">
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <h2>Our Love Story</h2>
                    <p>How we met, fell in love, and decided to say "I do"</p>
                </motion.div>

                <div className="story-grid">
                    <motion.div
                        className="story-image"
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <img src={IMAGES.couple} alt="Couple" />
                    </motion.div>

                    <motion.div
                        className="story-content"
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <h3>It started with a coffee...</h3>
                        <p>
                            It began with a casual introduction by our families, but a cup of chai at Princep Ghat changed everything.
                            We realized we shared more than just a heritage—we shared dreams.
                        </p>
                        <h3>The Proposal</h3>
                        <p>
                            During Durga Puja, amidst the sound of dhak and the smell of dhunuchi, Souvik asked Anwesha to be his partner for life.
                            With the blessings of Maa Durga, she said yes.
                        </p>
                        <p className="quote">"Tomake chai, aaro kache."</p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default OurStory;
