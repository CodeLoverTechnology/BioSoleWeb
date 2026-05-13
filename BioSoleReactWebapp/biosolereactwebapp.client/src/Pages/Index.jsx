import React from "react";
import "../style/Home.css";

export default function Home() {
    

    const testimonials = [1, 2, 3];

    const team = [1, 2, 3];

    return (
        <div className="home-page">            
            
            {/* SERVICES */}
            <section className="services-section">
                <div className="container">
                    <div className="section-header light">
                        <span className="section-tag">SERVICES</span>
                        <h2>Professional Aquaculture Services</h2>
                    </div>

                    <div className="services-grid">
                        <div className="service-card">
                            <div className="service-icon">🌊</div>
                            <h3>Water Analysis</h3>
                            <p>
                                Professional pond water testing and quality optimization.
                            </p>
                        </div>

                        <div className="service-card">
                            <div className="service-icon">🧪</div>
                            <h3>Research & Development</h3>
                            <p>
                                Innovative R&D support for sustainable aquaculture farming.
                            </p>
                        </div>

                        <div className="service-card">
                            <div className="service-icon">📈</div>
                            <h3>Growth Monitoring</h3>
                            <p>
                                Advanced monitoring systems to improve shrimp productivity.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* TESTIMONIAL */}
            <section className="testimonial-section">
                <div className="container">
                    <div className="section-header">
                        <span className="section-tag">TESTIMONIALS</span>
                        <h2>What Our Clients Say</h2>
                    </div>

                    <div className="testimonial-grid">
                        {testimonials.map((item, index) => (
                            <div className="testimonial-card" key={index}>
                                <div className="quote">❝</div>

                                <p>
                                    Excellent products and outstanding customer support. Our farm
                                    productivity improved significantly after using Biosol
                                    products.
                                </p>

                                <div className="client">
                                    <img src="/images/avatar.png" alt="client" />
                                    <div>
                                        <h4>Happy Customer</h4>
                                        <span>Aqua Farmer</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* TEAM */}
            <section className="team-section">
                <div className="container">
                    <div className="section-header">
                        <span className="section-tag">OUR TEAM</span>
                        <h2>Meet Our Experts</h2>
                    </div>

                    <div className="team-grid">
                        {team.map((item, index) => (
                            <div className="team-card" key={index}>
                                <div className="team-image">
                                    <img src="/images/avatar.png" alt="team" />
                                </div>

                                <h3>Team Member</h3>
                                <span>Aquaculture Expert</span>

                                <p>
                                    Experienced professional delivering quality aquaculture
                                    solutions.
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* NEWSLETTER */}
            <section className="newsletter">
                <div className="container">
                    <div className="newsletter-box">
                        <div>
                            <h2>Subscribe Newsletter</h2>
                            <p>Get latest updates and product information.</p>
                        </div>

                        <form className="newsletter-form">
                            <input type="email" placeholder="Enter your email..." />
                            <button>Subscribe</button>
                        </form>
                    </div>
                </div>
            </section>

        </div>
    );
}