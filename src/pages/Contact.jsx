import {
    FaMapMarkerAlt,
    FaPhoneAlt,
    FaEnvelope,
    FaClock,
    FaLinkedinIn,
    FaInstagram
} from "react-icons/fa";
import ContactForm from "../components/ContactForm";
import { contactDetails } from "../data/siteContent";
import { useContactForm } from "../hooks/useContactForm";
import "../styles/Contact.css";

const iconMap = {
    location: FaMapMarkerAlt,
    phone: FaPhoneAlt,
    email: FaEnvelope,
    hours: FaClock,
};

const Contact = () => {
    const { formData, isSubmitting, submitState, handleChange, handleSubmit } = useContactForm();

    return (
        <div className="contact-page">
            <section className="contact-hero">
                <div className="contact-container contact-hero-inner">
                    <h1>Get in Touch</h1>
                    <p>
                        Have a question or a project in mind? We'd love to hear from you.
                    </p>
                </div>
            </section>

            <section className="contact-main">
                <div className="contact-container">
                    <div className="contact-wrapper">
                        <ContactForm
                            className="contact-form contact-form--contact-page"
                            formData={formData}
                            handleChange={handleChange}
                            handleSubmit={handleSubmit}
                            isSubmitting={isSubmitting}
                            submitState={submitState}
                        />

                        <div className="contact-right">
                            {contactDetails.map((item) => {
                                const Icon = iconMap[item.kind];

                                return (
                                    <div className="info-card" key={item.title}>
                                        <span className="info-icon">
                                            <Icon aria-hidden="true" />
                                        </span>
                                        <div>
                                            <h4>{item.title}</h4>
                                            <p>{item.body}</p>
                                        </div>
                                    </div>
                                );
                            })}

                            <div className="social-card">
                                <h4>Follow Us</h4>
                                <div className="social-icons">
                                    <a
                                        href="https://www.linkedin.com/company/fayzora-technologies"
                                        aria-label="LinkedIn"
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        <FaLinkedinIn aria-hidden="true" />
                                    </a>
                                    <a
                                        href="https://www.instagram.com/fayzora_official?utm_source=qr&igsh=eHZnanF6eWtkY3Ft"
                                        aria-label="Instagram"
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        <FaInstagram aria-hidden="true" />
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;
