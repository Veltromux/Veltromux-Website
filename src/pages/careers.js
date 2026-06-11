import React, { useState } from "react";
import { Link } from "gatsby";
import Layout from "../components/layout/Layout";
import Seo from "../components/Seo";
import { jobListings, benefits } from "../data/jobs";
import { future, futureImg } from "../data/siteImages";
import * as styles from "./careers.module.css";

const benefitIcons = {
  FiHeart: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>,
  FiClock: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
  FiUsers: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
  FiBook: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>,
  FiMonitor: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>,
  FiGlobe: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>,
};

const departments = ["All", "Engineering", "Sales", "Design"];

const CareersPage = () => {
  const [activeDept, setActiveDept] = useState("All");
  const [openJob, setOpenJob] = useState(null);

  const filteredJobs = activeDept === "All"
    ? jobListings
    : jobListings.filter(j => j.department === activeDept);

  return (
    <Layout>
      {/* ===== HERO ===== */}
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroGrid}>
            <div className={styles.heroLeft}>
              <span className="section-tag">Careers</span>
              <h1 className={styles.heroTitle}>
                Build the Future of<br />
                <span className={styles.heroAccent}>Enterprise Tech.</span>
              </h1>
              <p className={styles.heroSubtitle}>
                Join a team of world-class engineers, designers, and strategists building technology that powers enterprises worldwide.
              </p>
              <div className={styles.heroActions}>
                <a href="#openings" className="btn-primary">View Open Roles</a>
                <Link to="/about-us" className="btn-outline">Our Culture →</Link>
              </div>
              <div className={styles.heroSocial}>
                <span className={styles.socialLabel}>4.8/5 on Glassdoor</span>
                <div className={styles.stars}>★★★★★</div>
              </div>
            </div>
            <div className={styles.heroRight}>
              <div className={styles.heroBannerWrap}>
                <img
                  src={futureImg(future.heroCareers)}
                  alt="Futuristic glass architecture and open workspace"
                  className={styles.heroBanner}
                  loading="eager"
                />
              </div>
              <div className={styles.heroVisual}>
                <div className={styles.visualCard}>
                  <span className={styles.visualEmoji}>🚀</span>
                  <span className={styles.visualText}>Remote-first culture</span>
                </div>
                <div className={styles.visualCard}>
                  <span className={styles.visualEmoji}>🌍</span>
                  <span className={styles.visualText}>20+ nationalities</span>
                </div>
                <div className={styles.visualCard}>
                  <span className={styles.visualEmoji}>💡</span>
                  <span className={styles.visualText}>Innovation-driven</span>
                </div>
                <div className={styles.visualCard}>
                  <span className={styles.visualEmoji}>📈</span>
                  <span className={styles.visualText}>Rapid growth</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.benefitsSection}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className="section-tag">Why VeltroMux?</span>
            <h2 className={styles.sectionTitle}>More than just a great job.</h2>
            <p className={styles.sectionSub}>
              We invest in our people the same way we invest in our clients — comprehensively and for the long term.
            </p>
          </div>
          <div className={styles.benefitsGrid}>
            {benefits.map((b) => (
              <div key={b.id} className={styles.benefitCard}>
                <div className={styles.benefitIcon}>
                  {benefitIcons[b.icon]}
                </div>
                <h3 className={styles.benefitTitle}>{b.title}</h3>
                <p className={styles.benefitDesc}>{b.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== JOB LISTINGS ===== */}
      <section className={styles.jobsSection} id="openings">
        <div className="container">
          <div className={styles.jobsHeader}>
            <div>
              <span className="section-tag">Open Roles</span>
              <h2 className={styles.sectionTitle}>Find your place.</h2>
              <p className={styles.sectionSub}>Join us anywhere in the world — remote roles available globally.</p>
            </div>
            <div className={styles.deptFilters}>
              {departments.map((dept) => (
                <button
                  key={dept}
                  className={`${styles.deptFilter} ${activeDept === dept ? styles.deptFilterActive : ""}`}
                  onClick={() => setActiveDept(dept)}
                >
                  {dept}
                </button>
              ))}
            </div>
          </div>
          <div className={styles.jobsList}>
            {filteredJobs.map((job) => (
              <div
                key={job.id}
                className={`${styles.jobRow} ${openJob === job.id ? styles.jobRowOpen : ""}`}
                onClick={() => setOpenJob(openJob === job.id ? null : job.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === "Enter" && setOpenJob(openJob === job.id ? null : job.id)}
              >
                <div className={styles.jobTop}>
                  <div className={styles.jobMeta}>
                    <h3 className={styles.jobTitle}>{job.title}</h3>
                    <div className={styles.jobTags}>
                      <span className={styles.jobTag}>{job.department}</span>
                      <span className={styles.jobTag}>{job.location}</span>
                      <span className={styles.jobTag}>{job.type}</span>
                    </div>
                  </div>
                  <div className={styles.jobToggle}>
                    <svg
                      width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                      className={openJob === job.id ? styles.chevronOpen : ""}
                    >
                      <polyline points="6 9 12 15 18 9"/>
                    </svg>
                  </div>
                </div>
                {openJob === job.id && (
                  <div className={styles.jobExpanded}>
                    <p className={styles.jobDesc}>{job.description}</p>
                    <div className={styles.jobReqs}>
                      <h4>Key Requirements</h4>
                      <ul>
                        {job.requirements.map((r) => (
                          <li key={r}>
                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                            {r}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <Link to="/contact" className={styles.applyBtn}>Apply Now →</Link>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CULTURE PHOTOS ===== */}
      <section className={styles.cultureSection}>
        <div className="container">
          <div className={styles.cultureGrid}>
            <div className={styles.cultureImage}>
              <img
                src={futureImg(future.cultureTeam)}
                alt="Engineers collaborating in a modern office"
                className={styles.culturePhoto}
                loading="lazy"
              />
            </div>
            <div className={styles.cultureImage}>
              <img
                src={futureImg(future.cultureCity)}
                alt="Futuristic urban tech campus"
                className={styles.culturePhoto}
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ===== NO ROLE CTA ===== */}
      <section className={styles.noRoleSection}>
        <div className="container">
          <div className={styles.noRoleBox}>
            <div className={styles.noRoleContent}>
              <h2 className={styles.noRoleTitle}>
                Don't see a role that fits?<br />
                We're always looking for <span className={styles.noRoleAccent}>exceptional</span> talent.
              </h2>
              <p className={styles.noRoleSub}>
                Drop us your resume and tell us what you're great at. We'll reach out when the perfect role opens up.
              </p>
              <Link to="/contact" className="btn-primary">Send Open Application →</Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default CareersPage;

export const Head = () => <Seo title="Careers" description="Join VeltroMux — build the future of enterprise technology with a world-class team of engineers, designers, and strategists." />;
