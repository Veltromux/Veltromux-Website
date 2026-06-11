import React from "react";
import { Link } from "gatsby";
import Layout from "../components/layout/Layout";
import Seo from "../components/Seo";
import { values } from "../data/team";
import { future, futureImg } from "../data/siteImages";
import * as styles from "./about-us.module.css";

const valueIcons = {
  FiZap: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>,
  FiHeart: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>,
  FiAward: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/></svg>,
};

const partnerLogos = ["TechWorld", "CloudPeak", "OpenShift", "DataSync", "InfraBase"];

const AboutPage = () => {
  return (
    <Layout>
      {/* ===== HERO ===== */}
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroGrid}>
            <div className={styles.heroLeft}>
              <span className="section-tag">About Us</span>
              <h1 className={styles.heroTitle}>
                The People Behind<br />
                <span className={styles.heroAccent}>Innovation.</span>
              </h1>
              <p className={styles.heroSubtitle}>
                VeltroMux is a global enterprise technology partner founded on the belief that the right technology partner changes everything. We combine deep technical expertise with strategic thinking to help enterprises build their digital future.
              </p>
              <div className={styles.heroActions}>
                <Link to="/careers" className="btn-primary">Join Our Team</Link>
                <Link to="/contact" className="btn-outline">Get in Touch →</Link>
              </div>
            </div>
            <div className={styles.heroRight}>
              <div className={styles.heroStack}>
                <div className={styles.heroPhotoWrap}>
                  <img
                    src={futureImg(future.heroAbout)}
                    alt="Team collaborating on enterprise technology strategy"
                    className={styles.heroPhoto}
                    loading="eager"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== VALUES ===== */}
      <section className={styles.valuesSection}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className="section-tag">Philosophy</span>
            <h2 className={styles.sectionTitle}>Guided by Our Values</h2>
            <p className={styles.sectionSub}>
              Our values aren't just words — they're operational commitments that guide every partnership and every line of code.
            </p>
          </div>
          <div className={styles.valuesGrid}>
            {values.map((val) => (
              <div key={val.id} className={styles.valueCard}>
                <div className={styles.valueIcon}>
                  {valueIcons[val.icon]}
                </div>
                <h3 className={styles.valueTitle}>{val.title}</h3>
                <p className={styles.valueDesc}>{val.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* ===== RECOGNITION ===== */}
      <section className={styles.recognitionSection}>
        <div className="container">
          <p className={styles.recognitionLabel}>Recognised by Industry Leaders</p>
          <div className={styles.recognitionRow}>
            {partnerLogos.map((logo) => (
              <div key={logo} className={styles.recognitionBadge}>{logo}</div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== LIFE AT VELTROMUX ===== */}
      <section className={styles.lifeSection}>
        <div className="container">
          <div className={styles.lifeGrid}>
            <div className={styles.lifeLeft}>
              <div className={styles.lifeImageFrame}>
                <img
                  src={futureImg(future.lifeWorkplace)}
                  alt="Diverse team collaborating at VeltroMux"
                  className={styles.lifePhoto}
                  loading="lazy"
                />
                <div className={styles.lifeCaption}>
                  <span>Life at VeltroMux</span>
                  <p>Collaborative. Innovative. Global.</p>
                </div>
              </div>
            </div>
            <div className={styles.lifeRight}>
              <div className={styles.bestPlaceCard}>
                <div className={styles.bestPlaceIcon}>🏆</div>
                <h3 className={styles.bestPlaceTitle}>Best Place to Work</h3>
                <p className={styles.bestPlaceDesc}>
                  Ranked among the top 50 best technology companies to work for globally — 3 years running.
                </p>
                <Link to="/careers" className={styles.bestPlaceBtn}>Join Our Team →</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default AboutPage;

export const Head = () => <Seo title="About Us" description="Learn about VeltroMux — our story, values, leadership team, and the mission driving our enterprise technology innovation." />;
