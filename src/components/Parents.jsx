import React from 'react';
import { motion } from 'framer-motion';
import '../styles/components/_parents.scss';

const Parents = () => {
    return (
        <section className="parents" id="family">
            <div className="container">
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    The Family
                </motion.h2>

                <div className="parents-grid">
                    <motion.div
                        className="family-side groom"
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <h3>Souvik's Family</h3>
                        <div className="names">
                            <p className="role">Father</p>
                            <p className="name">Mr. Sudarshan Mukherjee</p>
                            <p className="role">Mother</p>
                            <p className="name">Mrs. Madhumita Mukherjee</p>
                        </div>
                    </motion.div>

                    <div className="divider"></div>

                    <motion.div
                        className="family-side bride"
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <h3>Anwesha's Family</h3>
                        <div className="names">
                            <p className="role">Father</p>
                            <p className="name">Mr. Subhasish Banerjee</p>
                            <p className="role">Mother</p>
                            <p className="name">Mrs. Anindita Banerjee</p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Parents;
