import React from "react";
import { Link } from "gatsby";
import Layout from "../components/layout/Layout";
import Seo from "../components/Seo";
import { solutions, technicalFeatures } from "../data/solutions";
import { futureImg } from "../data/siteImages";
import * as styles from "./solutions.module.css";

const techIcons = {
  FiZap: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>,
  FiBarChart2: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>,
  FiShield: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
  FiActivity: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>,
};

const SolutionsPage = () => {
  return (
    <Layout>
      {/* ===== HERO ===== */}
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroGrid}>
            <div className={styles.heroLeft}>
              <span className="section-tag">Solutions</span>
              <h1 className={styles.heroTitle}>
                Precision-<br />
                <span className={styles.heroAccent}>Engineered</span><br />
                Solutions
              </h1>
              <p className={styles.heroSubtitle}>
                Tailored enterprise platforms that integrate seamlessly with your existing ecosystem and scale with your ambitions.
              </p>
              <div className={styles.heroActions}>
                <Link to="/contact" className="btn-primary">Start a Project</Link>
                <Link to="/services" className="btn-outline">Explore Services →</Link>
              </div>
            </div>
            <div className={styles.heroRight}>
              <div className={styles.heroVisual}>
                <div className={styles.visualOrb} />
                <div className={styles.visualGrid}>
                  {["ERP", "CRM", "AI/ML", "Cloud", "Security", "DevOps"].map((tag) => (
                    <div key={tag} className={styles.visualTag}>{tag}</div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== SOLUTIONS GRID ===== */}
      <section className={styles.solutionsSection}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className="section-tag">What We Build</span>
            <h2 className={styles.sectionTitle}>Enterprise-Grade Platforms</h2>
            <p className={styles.sectionSub}>
              From ERP systems to AI-driven analytics — our solutions are built for the demands of modern enterprise.
            </p>
          </div>
          <div className={styles.solutionsGrid}>
            {solutions.map((sol) => (
              <div key={sol.id} className={styles.solutionCard}>
                <div className={styles.cardImageWrap}>
                  <img
                    src={futureImg(sol.image)}
                    alt={sol.title}
                    className={styles.cardImage}
                    loading="lazy"
                  />
                </div>
                <div className={styles.cardHeader}>
                  <span className={styles.cardCategory}>{sol.category}</span>
                  <span className={styles.cardSubtitle}>{sol.subtitle}</span>
                </div>
                <h3 className={styles.cardTitle}>{sol.title}</h3>
                <p className={styles.cardDesc}>{sol.description}</p>
                <ul className={styles.cardFeatures}>
                  {sol.features.map((f) => (
                    <li key={f}>
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link to="/contact" className={styles.cardLink}>Learn More →</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TECHNICAL SOVEREIGNTY ===== */}
      <section className={styles.techSection}>
        <div className={styles.techBg} />
        <div className="container">
          <div className={styles.techGrid}>
            <div className={styles.techLeft}>
              <span className={styles.techTag}>
                <span className={styles.techDot} />
                Infrastructure Layer
              </span>
              <h2 className={styles.techTitle}>Technical<br />Sovereignty</h2>
              <p className={styles.techDesc}>
                We give enterprises full control over their data, deployments, and infrastructure. No vendor lock-in. No black boxes.
              </p>
            </div>
            <div className={styles.techRight}>
              {technicalFeatures.map((feat) => (
                <div key={feat.id} className={styles.techFeatureCard}>
                  <div className={styles.techFeatureIcon}>
                    {techIcons[feat.icon]}
                  </div>
                  <div>
                    <h4 className={styles.techFeatureTitle}>{feat.title}</h4>
                    <p className={styles.techFeatureDesc}>{feat.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className={styles.ctaSection}>
        <div className="container">
          <div className={styles.ctaBox}>
            <div className={styles.ctaGlow} />
            <h2 className={styles.ctaTitle}>
              Ready to Upgrade Your<br />
              <span className={styles.ctaGrad}>Enterprise Architecture?</span>
            </h2>
            <p className={styles.ctaSub}>Let's design your next-generation platform together.</p>
            <div className={styles.ctaActions}>
              <Link to="/contact" className="btn-primary">Schedule a Demo Today</Link>
              <Link to="/services" className="btn-outline">View Our Clients →</Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default SolutionsPage;

export const Head = () => <Seo title="Enterprise Solutions" description="Precision-engineered enterprise platforms: ERP, CRM, AI analytics, DevSecOps pipelines, and collaboration tools." />;
