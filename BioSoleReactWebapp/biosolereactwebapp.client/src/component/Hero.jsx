import React from "react";
import "../style/Hero.css";

export default function HeroSection() {
    return (
        <section className="hero">

            {/* Background Overlay */}
            <div className="hero-overlay"></div>

            {/* Animated Shapes */}
            <div className="shape shape1"></div>
            <div className="shape shape2"></div>
            <div className="shape shape3"></div>

            {/* Left Content */}
            <div className="hero-content">

                <span className="hero-badge">
                    Aquaculture Excellence
                </span>

                <h1>
                    Sustainable <span>Aquaculture</span>
                    <br />
                    Solutions For Modern Farming
                </h1>

                <p>
                    World-class aquaculture products with advanced research,
                    innovation, and expert consultation services for modern
                    aqua farming industries.
                </p>

                <div className="hero-buttons">
                    <button className="primary-btn">
                        Explore Products
                    </button>

                    <button className="secondary-btn">
                        Contact Us
                    </button>
                </div>
            </div>

            {/* Floating Experience Card */}
            <div className="floating-card">
                <h3>10+ Years Experience</h3>

                <p>
                    Trusted by thousands of aqua farmers across India.
                </p>
            </div>

        </section>
    );
}