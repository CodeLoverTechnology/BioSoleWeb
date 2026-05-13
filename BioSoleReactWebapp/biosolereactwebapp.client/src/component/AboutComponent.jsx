import React from "react";

export default function AboutSection() {
    return (
        <section className="about-section">

            <div className="container">
                <div className="about-grid">
                    <div className="about-image">
                        <img src="../src/assets/images/Biosol_india_office.JPG" alt="office" />
                    </div>

                    <div className="about-content">
                        <h2 className="section-tag">Getting started</h2>

                        <p>
                            BIOSOL INDIA was established in 2012 by a team of aquaculture expertise with a transcend vision of attaining world class products through the firm commitment and continuous effort in a teamwork.
                        </p>

                        <p>
                            The company is devoted towards sustainable aquaculture with a firm & innovative research & development projects. The team has an experience of over 10 years in the field of aquaculture. The R & D consisting of technical experts having experience of over 20 years in healthcare sector which supported with the various trial results and feedback from the field.
                        </p>

                        <button className="primary-btn">Read More</button>
                    </div>
                </div>
            </div>
        </section>
    );
}

