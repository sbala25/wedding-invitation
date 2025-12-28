import React, { useState } from 'react';
import { motion } from 'framer-motion';
import '../styles/components/_rsvp.scss';

const RSVP = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        guests: '1',
        attendance: 'accept'
    });

    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(formData);
        // Simulate API call
        setTimeout(() => {
            setSubmitted(true);
        }, 1000);
    };

    return (
        <section className="rsvp" id="rsvp">
            <div className="container">
                <motion.div
                    className="rsvp-card"
                    initial={{ scale: 0.9, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                >
                    <h2>RSVP</h2>
                    <p>Please respond by September 1st, 2026</p>

                    {!submitted ? (
                        <form onSubmit={handleSubmit}>
                            <div className="form-group">
                                <input
                                    type="text"
                                    name="name"
                                    placeholder="Full Name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Email Address"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label>Number of Guests</label>
                                    <select name="guests" value={formData.guests} onChange={handleChange}>
                                        {[1, 2, 3, 4, 5].map(num => (
                                            <option key={num} value={num}>{num}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="form-group radio-group">
                                    <label>
                                        <input
                                            type="radio"
                                            name="attendance"
                                            value="accept"
                                            checked={formData.attendance === 'accept'}
                                            onChange={handleChange}
                                        />
                                        Joyfully Accept
                                    </label>
                                    <label>
                                        <input
                                            type="radio"
                                            name="attendance"
                                            value="decline"
                                            checked={formData.attendance === 'decline'}
                                            onChange={handleChange}
                                        />
                                        Regretfully Decline
                                    </label>
                                </div>
                            </div>

                            <motion.button
                                type="submit"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                Send RSVP
                            </motion.button>
                        </form>
                    ) : (
                        <motion.div
                            className="success-message"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                        >
                            <h3>Thank You!</h3>
                            <p>We can't wait to celebrate with you!</p>
                        </motion.div>
                    )}
                </motion.div>
            </div>
        </section>
    );
};

export default RSVP;
