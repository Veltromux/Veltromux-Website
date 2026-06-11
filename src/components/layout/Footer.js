import React from "react";
import { Link } from "gatsby";
import * as styles from "./Footer.module.css";

const quickLinks = [
  { label: "Home", path: "/" },
  { label: "Services", path: "/services" },
  { label: "Solutions", path: "/solutions" },
  { label: "About Us", path: "/about-us" },
  { label: "Careers", path: "/careers" },
  { label: "Contact", path: "/contact" },
];

const serviceLinks = [
  { label: "Custom Software", path: "/services" },
  { label: "AI & Automation", path: "/services" },
  { label: "Cloud Infrastructure", path: "/services" },
  { label: "Cybersecurity", path: "/services" },
  { label: "Web & Mobile", path: "/services" },
];

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          {/* Brand Column */}
          <div className={styles.brand}>
            <Link to="/" className={styles.logo}>
              <img src="/images/logo.png" alt="VeltroMux" className={styles.logoImg} />
            </Link>
            <p className={styles.tagline}>
              Delivering innovative, scalable, and secure technology solutions for the modern digital enterprise.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className={styles.colTitle}>Quick Links</h4>
            <ul className={styles.linkList}>
              {quickLinks.map((link) => (
                <li key={link.path + link.label}>
                  <Link to={link.path} className={styles.footerLink}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className={styles.colTitle}>Our Services</h4>
            <ul className={styles.linkList}>
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.path} className={styles.footerLink}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className={styles.colTitle}>Contact Us</h4>
            <ul className={styles.contactList}>
              <li>
                <span className={styles.contactIcon}>✉</span>
                <a href="mailto:support@veltromux.com" className={styles.footerLink}>support@veltromux.com</a>
              </li>
              <li>
                <span className={styles.contactIcon}>📞</span>
                <a href="tel:+919890344830" className={styles.footerLink}>+91 98903 44830</a>
              </li>
              <li>
                <span className={styles.contactIcon}>📍</span>
                <span className={styles.contactText}>Savannah N 101, Baif Road,<br />Pune, Maharashtra - 412207, India</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className={styles.bottom}>
          <p className={styles.copyright}>© 2026 VeltroMux. All rights reserved.</p>
          <div className={styles.legal}>
            <Link to="/privacy" className={styles.legalLink}>Privacy Policy</Link>
            <Link to="/terms" className={styles.legalLink}>Terms of Service</Link>
            <Link to="/cookies" className={styles.legalLink}>Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
