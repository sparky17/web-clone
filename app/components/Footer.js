import React from 'react';
import './Footer.css'; // Importing CSS for styling

const Footer = () => {
    return (
        <footer className="footer-container">
            <div className="footer-section">
                <div className="footer-logo">
                    <img    src="https://static.wixstatic.com/media/7d5992_d4852575a5c94b52abd9d45dbd7df522~mv2.png/v1/fill/w_144,h_130,al_c,lg_1,q_85,enc_avif,quality_auto/7d5992_d4852575a5c94b52abd9d45dbd7df522~mv2.png"
                   alt="Logo" /> 
                    <p>SkyLink Aero Private Limited</p>
                    <p>Flat No 104, Dhanlaxmi Residency, Next to Tip Top</p>
                    <p>Plaza Thane MH 400604 IN</p>
                </div>
                <div className="footer-links">
                    <h1>Skylink Aero</h1>
                    <a href="mailto:info@skylinkaerotech.com">info@skylinkaerotech.com</a>
                    <p>© 2023 by SkyLink Aero Private Limited. Proudly created.</p>
                    <div className="social-icons">
                        <a href="http://facebook.com" target="_blank" rel="noopener noreferrer">FB</a>
                        <a href="http://instagram.com" target="_blank" rel="noopener noreferrer">IG</a>
                        <a href="http://linkedin.com" target="_blank" rel="noopener noreferrer">IN</a>
                    </div>
                </div>
            <div className="footer-links-footer">
                <p>Become a Partner or Collaboration</p>
                <p>Terms and Conditions</p>
                <p>Privacy Policy</p>
                <p>After Sales Support</p>
                <p>FAQs</p>
              
            </div>
            </div>
               
        </footer>
    );
}

export default Footer;
