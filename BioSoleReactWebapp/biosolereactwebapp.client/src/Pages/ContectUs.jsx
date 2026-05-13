import { useState } from "react";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { createContactUs } from "../services/productServices";

import { Mail, Phone, MapPin, Send } from "lucide-react";
import "../style/Contact.css";

export default function Contact() {

    const [formData, setFormData] = useState({
        name: "",
        contactNo: "",
        email: "",
        message: "",
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);
            const response = await createContactUs(formData);
            console.log(response);
            alert("Message Sent Successfully");
            setFormData({
                name: "",
                contactNo: "",
                email: "",
                message: "",
            });
        } catch (error) {
            console.log(error);

            alert("Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="contact-page">
            {/* HERO */}
            <div className="contact-hero">
                <div className="overlay"></div>

                <div className="hero-content">
                    <span className="contact-tag">GET IN TOUCH</span>

                    <h1>
                        Contact <span>Biosol India</span>
                    </h1>

                    <p>
                        We are here to support your aqua farming success with
                        innovative solutions and expert guidance.
                    </p>
                </div>
            </div>

            {/* CONTACT SECTION */}
            <div className="contact-container">
                {/* LEFT SIDE */}
                <div className="contact-info">
                    <div className="info-card">
                        <MapPin className="info-icon" />

                        <div>
                            <h3>Office Address</h3>

                            <p>
                                49-27-13/5, Kamal Building,
                                <br />
                                Seethampeta, Vishakhapatnam,
                                <br />
                                Andhra Pradesh - 530016
                            </p>
                        </div>
                    </div>

                    <div className="info-card">
                        <Phone className="info-icon" />

                        <div>
                            <h3>Phone Number</h3>

                            <p>+91 9876543210</p>
                        </div>
                    </div>

                    <div className="info-card">
                        <Mail className="info-icon" />

                        <div>
                            <h3>Email Address</h3>

                            <p>biosolin@gmail.com</p>
                        </div>
                    </div>

                    {/* IMAGE */}
                    <div className="office-image">
                        <img
                            src="../src/assets/images/BioSol_IndiaBanner.JPG"
                            alt="BioSol India"
                        />
                    </div>

                    {/* SOCIAL */}
                    <div className="social-icons">
                        <a href="#">
                            <FaFacebookF />
                        </a>

                        <a href="#">
                            <FaInstagram />
                        </a>

                        <a href="#">
                            <FaLinkedinIn />
                        </a>
                    </div>
                </div>

                {/* RIGHT SIDE */}
                <div className="contact-form-box">
                    <div className="form-header">
                        <span>CONTACT FORM</span>

                        <h2>Send us a Message</h2>

                        <p>
                            Fill out the form below and our team will contact
                            you shortly.
                        </p>
                    </div>

                    <form className="contact-form" onSubmit={handleSubmit}>
                        <div className="input-grid">
                            <div className="input-group">
                                <label>Name</label>
                                <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Enter your name" required />
                            </div>

                            <div className="input-group">
                                <label>Contact</label>

                                <input
                                    type="text"
                                    name="contactNo"
                                    value={formData.contactNo}
                                    onChange={handleChange}
                                    placeholder="Enter mobile number"
                                    required
                                />
                            </div>
                        </div>

                        <div className="input-group">
                            <label>Email</label>

                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Enter email address"
                                required
                            />
                        </div>

                        <div className="input-group">
                            <label>Message</label>

                            <textarea
                                rows="3"
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                placeholder="Write your message..."
                                required
                            ></textarea>
                        </div>

                        <button className="send-btn">
                            <Send size={18} />
                            Send Message
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
}