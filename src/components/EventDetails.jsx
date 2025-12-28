import React from 'react';
import { motion } from 'framer-motion';
import { IMAGES } from '../assets/images';
import '../styles/components/_event-details.scss';

const EventDetails = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.3
            }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: { y: 0, opacity: 1 }
    };

    const events = [
        {
            title: "Ashirbad / Engagement",
            date: "October 20, 2026",
            time: "6:00 PM",
            location: "The Grand Hall",
            image: IMAGES.engagement
        },
        {
            title: "Iburobhat",
            date: "October 23, 2026",
            time: "1:00 PM",
            location: "Bride's Residence",
            image: IMAGES.iburobhat
        },
        {
            title: "Biye (Wedding Ceremony)",
            date: "October 24, 2026",
            time: "6:00 PM",
            location: "The Grand Garden",
            image: IMAGES.wedding
        },
        {
            title: "Bou Bhat (Reception)",
            date: "October 25, 2026",
            time: "7:00 PM",
            location: "Royal Banquet Hall",
            image: IMAGES.reception
        }
    ];

    return (
        <section className="event-details" id="event">
            <div className="container">
                <motion.h2
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                >
                    Wedding Events
                </motion.h2>

                <motion.div
                    className="details-grid"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                >
                    {events.map((event, index) => (
                        <motion.div className="detail-card" variants={itemVariants} key={index}>
                            <div className="card-image">
                                <img src={event.image} alt={event.title} />
                            </div>
                            <h3>{event.title}</h3>
                            <p className="date">{event.date}</p>
                            <p className="time">{event.time}</p>
                            <p className="location">{event.location}</p>
                            <a
                                href="https://www.google.com/maps/place/Kolkata,+West+Bengal/@22.5726459,88.3638953,12z"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="map-link"
                            >
                                View Map
                            </a>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default EventDetails;
