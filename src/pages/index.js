import React from "react";
import { Link } from "gatsby";
import Layout from "../components/layout/Layout";
import Seo from "../components/Seo";
import { services } from "../data/services";
import { future, futureImg } from "../data/siteImages";
import * as styles from "./index.module.css";


const featuredSolutions = [
  {
    id: 1,
    tag: "Enterprise ERP",
    title: "Integrated Enterprise Resource Planning",
    description: "A unified platform connecting finance, HR, supply chain, and operations — giving decision-makers real-time visibility.",
    link: "/solutions",
    image: future.featuredErp,
  },
  {
    id: 2,
    tag: "AI Platform",
    title: "VeltroMux CRM",
    description: "An AI-powered CRM that predicts churn, surfaces upsell signals, and automates follow-ups across the customer lifecycle.",
    link: "/solutions",
    image: future.featuredCrm,
  },
  {
    id: 3,
    tag: "Security",
    title: "Sell Dark AI Navigation",
    description: "Proactive threat intelligence and real-time security posture monitoring powered by machine learning.",
    link: "/solutions",
    image: future.featuredSecurity,
  },
];

const testimonials = [
  {
    id: 1,
    quote: "VeltroMux transformed our legacy infrastructure into a modern, cloud-native ecosystem in under 6 months. Exceptional team.",
    author: "Sarah M.",
    role: "CTO, Apex Financial Group",
  },
  {
    id: 2,
    quote: "Their AI automation platform reduced our operational costs by 40%. The ROI exceeded every projection we had.",
    author: "David K.",
    role: "VP Operations, GlobalLogix",
  },
  {
    id: 3,
    quote: "Best enterprise IT partner we've worked with. Deep technical expertise, responsive, and genuinely invested in our success.",
    author: "Priya S.",
    role: "Director of Engineering, NovaTech",
  },
];

const serviceIcons = {
  FiCode: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
    </svg>
  ),
  FiCpu: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/>
      <line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/>
      <line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/>
      <line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/>
      <line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/>
    </svg>
  ),
  FiCloud: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/>
    </svg>
  ),
  FiShield: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
    </svg>
  ),
  FiGlobe: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/>
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
    </svg>
  ),
  FiSmartphone: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="5" y="2" width="14" height="20" rx="2" ry="2"/>
      <line x1="12" y1="18" x2="12.01" y2="18"/>
    </svg>
  ),
  FiTrendingUp: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>
    </svg>
  ),
  FiServer: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="8" rx="2" ry="2"/>
      <rect x="2" y="14" width="20" height="8" rx="2" ry="2"/>
      <line x1="6" y1="6" x2="6.01" y2="6"/>
      <line x1="6" y1="18" x2="6.01" y2="18"/>
    </svg>
  ),
};

const techPartners = ["Microsoft", "AWS", "Google Cloud", "Salesforce", "Oracle", "SAP"];

const HomePage = () => {
  return (
    <Layout>
      {/* ===== HERO ===== */}
      <section className={styles.hero}>
        <div className={styles.heroGlow} />
        <div className="container">
          <div className={styles.heroLayout}>
          <div className={styles.heroContent}>
            <span className={styles.heroTag}>
              <span className={styles.heroDot} />
              Global Enterprise IT Partner
            </span>
            <h1 className={styles.heroTitle}>
              Smart IT Solutions<br />
              for a <span className={styles.heroGradient}>Digital Future</span>
            </h1>
            <p className={styles.heroSubtitle}>
              We engineer powerful, secure, and scalable technology infrastructure for modern enterprises. From custom software to AI-powered automation — VeltroMux delivers.
            </p>
            <div className={styles.heroActions}>
              <Link to="/contact" className="btn-primary">
                Get in Touch
              </Link>
              <Link to="/solutions" className="btn-outline-white">
                Explore Solutions →
              </Link>
            </div>

          </div>
          <div className={styles.heroFigure}>
            <img
              src={futureImg(future.heroHome)}
              alt="Global digital infrastructure and network connectivity"
              className={styles.heroImage}
              loading="eager"
            />
            <div className={styles.heroImageOverlay} aria-hidden />
          </div>
          </div>
        </div>
      </section>

      {/* ===== SERVICES GRID ===== */}
      <section className={styles.servicesSection}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className="section-tag">What We Do</span>
            <h2 className={styles.sectionTitle}>
              Comprehensive IT Services<br />for Every Modern Need
            </h2>
            <p className={styles.sectionSubtitle}>
              From cloud infrastructure to AI automation, our end-to-end services cover every dimension of your enterprise technology stack.
            </p>
          </div>
          <div className={styles.servicesGrid}>
            {services.map((service) => (
              <div key={service.id} className={styles.serviceCard}>
                <div className={styles.serviceIcon}>
                  {serviceIcons[service.icon]}
                </div>
                <h3 className={styles.serviceTitle}>{service.title}</h3>
                <p className={styles.serviceDesc}>{service.description}</p>
                <ul className={styles.serviceFeatures}>
                  {service.features.slice(0, 3).map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className={styles.sectionCenterAction}>
            <Link to="/services" className="btn-outline">
              View All Services →
            </Link>
          </div>
        </div>
      </section>

      {/* ===== WHY VELTROMUX ===== */}
      <section className={styles.whySection}>
        <div className={styles.whyGlow} />
        <div className="container">
          <div className={styles.whyGrid}>
            <div className={styles.whyLeft}>
              <span className="section-tag">Why VeltroMux</span>
              <h2 className={styles.whyTitle}>
                Why creating innovative<br />
                solutions for Every<br />
                Modern Enterprise
              </h2>
              <p className={styles.whyDesc}>
                We don't just deliver code — we deliver outcomes. Our team of 200+ engineers, architects, and strategists are embedded in your success from day one.
              </p>
              <Link to="/about-us" className="btn-primary">Learn More →</Link>
            </div>
            <div className={styles.whyRight}>
              <div className={styles.whyMedia}>
                <img
                  src={futureImg(future.whyInnovation)}
                  alt="Futuristic data visualization and innovation"
                  className={styles.whyImage}
                  loading="lazy"
                />
              </div>
              <div className={styles.whyFeatures}>
                <div className={styles.whyFeature}>
                  <div className={styles.whyFeatureIcon}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"/></svg>
                  </div>
                  <div>
                    <h4>Battle-Tested Architecture</h4>
                    <p>Systems designed for enterprise scale from day one — not retrofitted later.</p>
                  </div>
                </div>
                <div className={styles.whyFeature}>
                  <div className={styles.whyFeatureIcon}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"/></svg>
                  </div>
                  <div>
                    <h4>Security-First Mindset</h4>
                    <p>Every line of code is written with compliance and security baked in.</p>
                  </div>
                </div>
                <div className={styles.whyFeature}>
                  <div className={styles.whyFeatureIcon}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"/></svg>
                  </div>
                  <div>
                    <h4>AI-First Innovation</h4>
                    <p>We embed intelligence into every solution to future-proof your investment.</p>
                  </div>
                </div>
                <div className={styles.whyFeature}>
                  <div className={styles.whyFeatureIcon}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"/></svg>
                  </div>
                  <div>
                    <h4>Dedicated Support</h4>
                    <p>24/7 technical support with guaranteed SLAs and named account managers.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== TECH PARTNERS ===== */}
      <section className={styles.partnersSection}>
        <div className="container">
          <p className={styles.partnersLabel}>IT and Industry Expertise — Certified Partners</p>
          <div className={styles.partnersRow}>
            {techPartners.map((partner) => (
              <div key={partner} className={styles.partnerBadge}>{partner}</div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FEATURED SOLUTIONS ===== */}
      <section className={styles.featuredSection}>
        <div className="container">
          <div className={styles.featuredHeader}>
            <div>
              <span className="section-tag">Products</span>
              <h2 className={styles.sectionTitle}>Featured Solutions</h2>
            </div>
            <Link to="/solutions" className="btn-outline">View All →</Link>
          </div>
          <div className={styles.featuredList}>
            {featuredSolutions.map((sol) => (
              <div key={sol.id} className={styles.featuredCard}>
                <div className={styles.featuredCardInner}>
                  <span className={styles.featuredTag}>{sol.tag}</span>
                  <h3 className={styles.featuredTitle}>{sol.title}</h3>
                  <p className={styles.featuredDesc}>{sol.description}</p>
                  <Link to={sol.link} className={styles.featuredLink}>
                    Learn More →
                  </Link>
                </div>
                <div className={styles.featuredThumbWrap}>
                  <img
                    src={futureImg(sol.image)}
                    alt={sol.title}
                    className={styles.featuredThumb}
                    loading="lazy"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className={styles.testimonialsSection}>
        <div className="container">
          <div className="text-center" style={{ marginBottom: "3rem" }}>
            <span className="section-tag">Social Proof</span>
            <h2 className={styles.sectionTitleLight}>Trusted by Industry Leaders</h2>
          </div>
          <div className={styles.testimonialsGrid}>
            {testimonials.map((t) => (
              <div key={t.id} className={styles.testimonialCard}>
                <div className={styles.quoteIcon}>"</div>
                <p className={styles.quoteText}>{t.quote}</p>
                <div className={styles.quoteAuthor}>
                  <div className={styles.authorAvatar}>{t.author[0]}</div>
                  <div>
                    <div className={styles.authorName}>{t.author}</div>
                    <div className={styles.authorRole}>{t.role}</div>
                  </div>
                </div>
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
            <div className={styles.ctaContent}>
              <h2 className={styles.ctaTitle}>
                Need a Smart IT Growth Partner<br />
                to Build Your Digital Legacy?
              </h2>
              <p className={styles.ctaSubtitle}>
                Join 200+ global enterprises trusting VeltroMux with their digital infrastructure.
              </p>
              <div className={styles.ctaActions}>
                <Link to="/contact" className="btn-primary">Get Started Today</Link>
                <Link to="/solutions" className="btn-outline-white">View Case Studies →</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default HomePage;

export const Head = () => <Seo title="Smart IT Solutions for a Digital Future" />;
