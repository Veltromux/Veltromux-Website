import React from "react";
import { Link } from "gatsby";
import Layout from "../components/layout/Layout";
import Seo from "../components/Seo";
import { services } from "../data/services";
import { futureImg } from "../data/siteImages";
import * as styles from "./services.module.css";

const serviceIcons = {
  FiCode: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>,
  FiCpu: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></svg>,
  FiCloud: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/></svg>,
  FiShield: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
  FiGlobe: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>,
  FiSmartphone: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>,
  FiTrendingUp: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>,
  FiServer: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="8" rx="2" ry="2"/><rect x="2" y="14" width="20" height="8" rx="2" ry="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg>,
};

const deliverySteps = [
  { step: "01", title: "Discovery & Scoping", desc: "We audit your current systems, goals, and constraints to define the ideal scope and approach." },
  { step: "02", title: "Architecture & Planning", desc: "Our architects design a tailored technical blueprint with timelines, milestones, and risk assessment." },
  { step: "03", title: "Agile Development", desc: "Iterative sprints with weekly demos, continuous integration, and full transparency at every stage." },
  { step: "04", title: "QA & Security Review", desc: "Rigorous testing, penetration testing, and compliance validation before any deployment." },
  { step: "05", title: "Launch & Monitoring", desc: "Zero-downtime deployment with real-time monitoring, alerting, and 24/7 support from day one." },
];

const ServicesPage = () => {
  return (
    <Layout>
      {/* ===== SERVICES LIST ===== */}
      <section className={styles.servicesList}>
        <div className="container">
          <div className={styles.sectionTop}>
            <span className="section-tag">Our Services</span>
            <h1 className={styles.sectionTitle}>
              Future-Proofing<br />
              <span className={styles.sectionAccent}>the Modern Enterprise</span>
            </h1>
            <p className={styles.sectionSub}>From bespoke software engineering to AI-powered automation and enterprise cloud infrastructure — we cover the full spectrum of enterprise technology needs.</p>
            <div className={styles.heroActions}>
              <Link to="/contact" className="btn-primary">Book a Consultation</Link>
              <Link to="/solutions" className="btn-outline">View Solutions →</Link>
            </div>
          </div>

          <div className={styles.servicesContainer}>
            {services.map((service, index) => (
              <div
                key={service.id}
                className={`${styles.serviceRow} ${index % 2 !== 0 ? styles.serviceRowReverse : ""}`}
              >
                {/* Visual */}
                <div className={styles.serviceVisual}>
                  <div className={styles.serviceVisualInner}>
                    <img
                      src={futureImg(`service-0${service.id}.jpg`)}
                      alt={service.title}
                      className={styles.servicePhoto}
                      loading="lazy"
                    />
                    <div className={styles.serviceVisualGlow} />
                    <div className={styles.serviceVisualIcon}>
                      {serviceIcons[service.icon]}
                    </div>
                    <div className={styles.serviceVisualNumber}>0{service.id}</div>
                  </div>
                </div>

                {/* Content */}
                <div className={styles.serviceContent}>
                  <span className={styles.serviceTag}>{service.slug.replace(/-/g, " ").replace(/\b\w/g, c => c.toUpperCase())}</span>
                  <h3 className={styles.serviceHeading}>{service.title}</h3>
                  <p className={styles.serviceDesc}>{service.description}</p>
                  <ul className={styles.featureGrid}>
                    {service.features.map((f) => (
                      <li key={f} className={styles.featureItem}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link to="/contact" className={styles.serviceBtn}>
                    Get Started →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== DELIVERY PROCESS ===== */}
      <section className={styles.processSection}>
        <div className="container">
          <div className={styles.sectionTop + " " + styles.centerAlign}>
            <span className="section-tag">How We Work</span>
            <h2 className={styles.sectionTitle}>Our Delivery Process</h2>
            <p className={styles.sectionSub}>A proven, transparent methodology for reliable enterprise delivery.</p>
          </div>
          <div className={styles.processSteps}>
            {deliverySteps.map((step, i) => (
              <div key={step.step} className={styles.processStep}>
                <div className={styles.stepNumber}>{step.step}</div>
                {i < deliverySteps.length - 1 && <div className={styles.stepConnector} />}
                <h4 className={styles.stepTitle}>{step.title}</h4>
                <p className={styles.stepDesc}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className={styles.ctaSection}>
        <div className="container">
          <div className={styles.ctaBox}>
            <div className={styles.ctaGlow} />
            <h2 className={styles.ctaTitle}>
              Ready to accelerate your<br />
              <span className={styles.ctaGrad}>digital roadmap?</span>
            </h2>
            <p className={styles.ctaSub}>Tell us your challenge. We'll build the solution.</p>
            <div className={styles.ctaActions}>
              <Link to="/contact" className="btn-primary">Schedule a Call</Link>
              <Link to="/solutions" className="btn-outline-white">View Case Studies →</Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ServicesPage;

export const Head = () => <Seo title="Our Services" description="Full-spectrum enterprise IT services: custom software, AI automation, cloud infrastructure, cybersecurity, and more." />;
