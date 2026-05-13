import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "../style/Navbar.css";

import {
    FaFacebookF,
    FaInstagram,
    FaYoutube,
    FaBars,
    FaTimes,
    FaPhoneAlt,
} from "react-icons/fa";

import { MdEmail } from "react-icons/md";

export default function Navbar() {

    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    const location = useLocation();

    useEffect(() => {

        const handleScroll = () => {
            setScrolled(window.scrollY > 40);
        };

        window.addEventListener("scroll", handleScroll);

        return () =>
            window.removeEventListener("scroll", handleScroll);

    }, []);

    return (
        <>
            {/* TOPBAR */}
            <div className="topbar">

                <div className="top-left">

                    <span>
                        <FaPhoneAlt />
                        +91 9876543210
                    </span>

                    <span>
                        <MdEmail />
                        biosolin@gmail.com
                    </span>

                </div>

                <div className="top-right">

                    <a href="#">
                        <FaFacebookF />
                    </a>

                    <a href="#">
                        <FaInstagram />
                    </a>

                    <a href="#">
                        <FaYoutube />
                    </a>

                </div>

            </div>

            {/* NAVBAR */}
            <header
                className={
                    scrolled
                        ? "navbar-wrapper scrolled"
                        : "navbar-wrapper"
                }
            >

                <div className="navbar-container">

                    {/* LOGO */}
                    <Link to="/" className="logo-section">
                        <div className="logo-image">
                            <img src="../src/assets/images/BiosolIndia.png" alt="BioSol India" />
                        </div>
                    </Link>

                    {/* MENU */}
                    <ul className={ menuOpen ? "nav-links active" : "nav-links" }>
                        <li>
                            <Link to="/" onClick={() => setMenuOpen(false)} className={ location.pathname === "/" ? "active-link" : "" } >
                                Home
                            </Link>
                        </li>

                        <li>
                            <Link to="/about" onClick={() => setMenuOpen(false)} className={ location.pathname === "/about" ? "active-link" : "" } >
                                About
                            </Link>
                        </li>

                        <li>
                            <Link to="/products" onClick={() => setMenuOpen(false)} className={ location.pathname === "/services" ? "active-link" : "" } >
                                Services
                            </Link>
                        </li>

                        <li>
                            <Link to="/products" onClick={() => setMenuOpen(false)} className={ location.pathname === "/products" ? "active-link" : "" } >
                                Products
                            </Link>
                        </li>
                        <li>
                            <Link to="/blog" onClick={() => setMenuOpen(false)} className={location.pathname === "/blog" ? "active-link" : ""} >
                                Blog
                            </Link>
                        </li>

                        {/*<li>*/}
                        {/*    <Link*/}
                        {/*        to="/contact"*/}
                        {/*        onClick={() => setMenuOpen(false)}*/}
                        {/*        className={*/}
                        {/*            location.pathname === "/contact"*/}
                        {/*                ? "active-link"*/}
                        {/*                : ""*/}
                        {/*        }*/}
                        {/*    >*/}
                        {/*        Contact*/}
                        {/*    </Link>*/}
                        {/*</li>*/}

                        {/* MOBILE BUTTON */}
                        <div className="mobile-contact">

                            <Link
                                to="/contact"
                                className="contact-btn"
                                onClick={() => setMenuOpen(false)}
                            >
                                Contact Now
                            </Link>

                        </div>

                    </ul>

                    {/* RIGHT SIDE */}
                    <div className="right-side">

                        {/* DESKTOP BUTTON */}
                        <Link
                            to="/contact"
                            className="contact-btn desktop-btn"
                        >
                            Contact Now
                        </Link>

                        {/* MENU BUTTON */}
                        <button
                            className="menu-btn"
                            onClick={() =>
                                setMenuOpen(!menuOpen)
                            }
                        >
                            {
                                menuOpen
                                    ? <FaTimes />
                                    : <FaBars />
                            }
                        </button>

                    </div>

                </div>

            </header>

            {/* OVERLAY */}
            {
                menuOpen && (
                    <div
                        className="menu-overlay"
                        onClick={() =>
                            setMenuOpen(false)
                        }
                    ></div>
                )
            }
        </>
    );
}