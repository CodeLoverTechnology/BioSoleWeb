import React from "react";
import "../style/Footer.css";
import {
    FaFacebookF,
    FaInstagram,
    FaLinkedinIn,
    FaMapMarkerAlt,
    FaEnvelope,
} from "react-icons/fa";

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer-container">

                <div className="footer-row">

                    {/* About */}
                    <div className="footer-col">
                        <img
                            src="../src/assets/images/BioSol_IndiaBanner.jpg"
                            alt="BIOSOL INDIA"
                            className="footer-logo"
                        />

                        <h2>About Us</h2>

                        <p>
                            BIOSOL INDIA was established in 2012 by a team of
                            aquaculture experts with a transcend vision of attaining
                            world-class products through commitment and teamwork.
                        </p>
                        
                    </div>

                    {/* Quick Links */}
                    <div className="footer-col">
                        <h2>Quick Links</h2>

                        <ul>
                            <li><a href="#">Home</a></li>
                            <li><a href="#">About Us</a></li>
                            <li><a href="#">Products</a></li>
                            <li><a href="#">Services</a></li>
                            <li><a href="#">Contact Us</a></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div className="footer-col">
                        <h2>Contact Info</h2>

                        <p>
                            <FaMapMarkerAlt className="icon" />
                            49-27-13/5, Kamal Building,
                            <br />
                            Seethampeta,
                            <br />
                            Vishakhapatnam,
                            <br />
                            Andhra Pradesh - 530016
                        </p>

                        <p>
                            <FaEnvelope className="icon" />
                            <a href="mailto:biosolin@gmail.com">
                                biosolin@gmail.com,  info@biosolindia.com
                            </a>
                        </p>
                    </div>
                </div>
                <div className="social-icons">
                    <a href="#"><FaFacebookF /></a>
                    <a href="#"><FaInstagram /></a>
                    <a href="#"><FaLinkedinIn /></a>
                </div>

                {/* Bottom */}
                <div className="footer-bottom">
                    <p>© 2026 BIOSOL INDIA. All Rights Reserved. Developed By Codelover Technology</p>
                </div>

            </div>
        </footer>
    );
}