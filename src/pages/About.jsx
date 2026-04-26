import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { teamMembers } from "../data/siteContent";
import "../styles/About.css";

const About = () => {
    const shouldReduceMotion = useReducedMotion();
    const MotionDiv = motion.div;
    const MotionHeading = motion.h2;
    const MotionText = motion.p;
    const MotionArticle = motion.article;

    return (
        <section className="about-page">
            <div className="about-hero">
                <motion.h1
                    initial={shouldReduceMotion ? false : { opacity: 0, y: -30 }}
                    animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    About Fayzora Technologies
                </motion.h1>

                <MotionText
                    initial={shouldReduceMotion ? false : { opacity: 0 }}
                    animate={shouldReduceMotion ? undefined : { opacity: 1 }}
                    transition={{ delay: 0.3 }}
                >
                    Innovation, Excellence, and Digital Transformation
                </MotionText>
            </div>

            <div className="about-cards">
                <MotionDiv className="about-card" whileHover={shouldReduceMotion ? undefined : { y: -8 }}>
                    <div className="icon-circle">🎯</div>
                    <h3>Our Mission</h3>
                    <p>
                        To empower businesses with cutting-edge digital solutions
                        that drive growth and efficiency.
                    </p>
                </MotionDiv>

                <MotionDiv className="about-card" whileHover={shouldReduceMotion ? undefined : { y: -8 }}>
                    <div className="icon-circle">🚀</div>
                    <h3>Our Vision</h3>
                    <p>
                        To become a globally recognized technology partner
                        known for innovation and reliability.
                    </p>
                </MotionDiv>
            </div>

            <section className="why-us">
                <MotionHeading
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                    whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    Why Choose Us?
                </MotionHeading>

                <p className="why-subtitle">
                    We bring unique advantages that set us apart in the digital solutions space
                </p>

                <div className="why-grid">
                    <div className="why-card">
                        <span className="why-icon">🚀</span>
                        <h4>Rapid Development</h4>
                        <p>Faster time-to-market with high quality results.</p>
                    </div>

                    <div className="why-card">
                        <span className="why-icon">🛡️</span>
                        <h4>Security First</h4>
                        <p>Industry-leading practices ensure top-notch security.</p>
                    </div>

                    <div className="why-card">
                        <span className="why-icon">🎧</span>
                        <h4>24/7 Support</h4>
                        <p>Round-the-clock assistance to keep your business running.</p>
                    </div>

                    <div className="why-card">
                        <span className="why-icon">📈</span>
                        <h4>Scalable Solutions</h4>
                        <p>Our systems grow seamlessly with your business.</p>
                    </div>

                    <div className="why-card">
                        <span className="why-icon">👥</span>
                        <h4>Expert Team</h4>
                        <p>Skilled professionals with latest tech expertise.</p>
                    </div>

                    <div className="why-card">
                        <span className="why-icon">💰</span>
                        <h4>Cost Effective</h4>
                        <p>Transparent pricing with high ROI delivery.</p>
                    </div>
                </div>
            </section>

<section className="team-section">
    <MotionHeading
        initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
        whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
    >
        Meet Our Team
    </MotionHeading>

    <p className="team-subtitle">
        The talented individuals behind our success
    </p>

    <div className="team-grid">
        {teamMembers.map((member) => (
            <MotionArticle
                className="team-card"
                key={member.name}
                whileHover={shouldReduceMotion ? undefined : { y: -10 }}
            >
                <div className="team-avatar">{member.initials}</div>

                <h3>{member.name}</h3>
                <span className="team-role">{member.role}</span>

                <p className="team-desc">{member.description}</p>

                <ul className="team-info">
                    {member.info.map((item) => (
                        <li key={item}>{item}</li>
                    ))}
                </ul>
            </MotionArticle>
        ))}
    </div>
</section>

<section className="about-cta">
    <MotionHeading
        initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
        whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
    >
        Ready to Work With Us?
    </MotionHeading>

    <MotionText
        initial={shouldReduceMotion ? false : { opacity: 0 }}
        whileInView={shouldReduceMotion ? undefined : { opacity: 1 }}
        transition={{ delay: 0.2 }}
    >
        Let's discuss your project and see how we can help you achieve your goals.
    </MotionText>

    <div className="cta-buttons">
        <MotionDiv
            className="cta-primary"
            whileHover={shouldReduceMotion ? undefined : { scale: 1.05 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
        >
            <Link to="/contact">Get Started</Link>
        </MotionDiv>

        <MotionDiv
            className="cta-secondary"
            whileHover={shouldReduceMotion ? undefined : { scale: 1.05 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
        >
            <Link to="/portfolio">Our Work</Link>
        </MotionDiv>
    </div>
</section>
        </section>
    );
};

export default About;
