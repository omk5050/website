import { Link } from "react-router-dom";
import "../styles/Footer.css";
import { FaLinkedinIn, FaInstagram, FaGithub, } from "react-icons/fa6";
import { MdLocationOn, MdPhone, MdEmail } from "react-icons/md";
import { navLinks, socialLinks } from "../data/siteContent";

const socialIconMap = {
    linkedin: FaLinkedinIn,
    instagram: FaInstagram,
    github: FaGithub,
};

const Footer = () => {
    return (
        <footer className="footer">
        <div className="footer-container">

            <div className="footer-box">
            <Link className="footer-brand" to="/">
                <img
                    src="/logo.png"
                    alt="Fayzora Technologies logo"
                    width="52"
                    height="52"
                    loading="lazy"
                />
                <h2 className="footer-logo">Fayzora Technologies</h2>
            </Link>
            <p>
                Innovative digital solutions provider specializing in web
                development, mobile apps, and digital transformation services.
            </p>

            <div className="social-icons">
                {socialLinks.map((socialLink) => {
                    const Icon = socialIconMap[socialLink.kind];

                    return (
                        <a
                            key={socialLink.label}
                            href={socialLink.href}
                            aria-label={socialLink.label}
                            target="_blank"
                            rel="noreferrer"
                        >
                            <Icon aria-hidden="true" />
                        </a>
                    );
                })}
            </div>
        </div>

        <div className="footer-box">
            <h3>Quick Links</h3>
            <ul>
                {navLinks.map((link) => (
                    <li key={link.to}>
                        <Link to={link.to}>{link.label}</Link>
                    </li>
                ))}
            </ul>
        </div>


        <div className="footer-box">
            <h3>Services</h3>
            <ul>
            <li>Web Development</li>
            <li>Mobile App Development</li>
            <li>E-commerce Solutions</li>
            <li>Cloud Solutions</li>
            <li>IoT Development</li>
            </ul>
        </div>

        {/* Contact Info */}
        <div className="footer-box">
            <h3>Contact Info</h3>
            <p><MdLocationOn /> pune, Maharashtra, India</p>
            <p><MdPhone /> +91 7414987486</p>
            <p><MdEmail /> info@fayzoratech.com</p>
        </div>

        </div>

      {/* Bottom Bar */}
        <div className="footer-bottom">
        © 2026 Fayzora Technologies. All rights reserved.
        </div>
    </footer>
    );
};

export default Footer; 
