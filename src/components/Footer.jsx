import React from 'react';
import '../styles/components/_footer.scss';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <p>&copy; {new Date().getFullYear()} Souvik & Anwesha. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
