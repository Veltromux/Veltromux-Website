import React, { useState } from "react";
import { Link } from "gatsby";
import emailjs from "@emailjs/browser";
import Layout from "../components/layout/Layout";
import Seo from "../components/Seo";
import * as styles from "./contact.module.css";

// ─── EmailJS credentials ───────────────────────────────────────────────────
// 1. Sign up free at https://www.emailjs.com
// 2. Create an Email Service (Gmail / Outlook / SMTP) → copy the Service ID
// 3. Create an Email Template using the variables below → copy the Template ID
// 4. Go to Account → API Keys → copy your Public Key
// ───────────────────────────────────────────────────────────────────────────
const EMAILJS_SERVICE_ID  = "YOUR_SERVICE_ID";
const EMAILJS_TEMPLATE_ID = "YOUR_TEMPLATE_ID";
const EMAILJS_PUBLIC_KEY  = "YOUR_PUBLIC_KEY";

const services = [
  "Custom Software Development",
  "AI & Automation",
  "Cloud Infrastructure",
  "Cybersecurity Solutions",
  "Web & Mobile Development",
  "IT Strategy Consulting",
  "IT Infrastructure",
  "Other",
];

const offices = [
  {
    city: "Pune",
    country: "IN",
    address: "Savannah N 101, Baif Road, Pune, Maharashtra - 412207, India",
    phone: "+91 98903 44830",
    email: "support@veltromux.com",
  },
];

// Generate IST time slots every 30 min from 9:00 AM to 7:00 PM
const timeSlots = (() => {
  const slots = [];
  for (let h = 9; h <= 19; h++) {
    [0, 30].forEach((m) => {
      if (h === 19 && m === 30) return;
      const period = h < 12 ? "AM" : "PM";
      const hour12 = h % 12 === 0 ? 12 : h % 12;
      const min = m === 0 ? "00" : "30";
      slots.push(`${hour12}:${min} ${period} IST`);
    });
  }
  return slots;
})();

// Get today's date in YYYY-MM-DD for min date attribute
const todayIST = (() => {
  const now = new Date();
  // offset to IST (UTC+5:30)
  const ist = new Date(now.getTime() + (5.5 * 60 - now.getTimezoneOffset()) * 60000);
  return ist.toISOString().split("T")[0];
})();

const ContactPage = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    company: "",
    email: "",
    phone: "",
    service: "",
    demoDate: "",
    demoTime: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSending(true);
    setSendError("");

    const templateParams = {
      from_name:    formData.fullName,
      company:      formData.company || "—",
      email:        formData.email,
      phone:        formData.phone || "—",
      service:      formData.service || "—",
      demo_date:    formData.demoDate || "Not requested",
      demo_time:    formData.demoTime || "Not requested",
      message:      formData.message,
      to_email:     "support@veltromux.com",
    };

    emailjs
      .send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams, EMAILJS_PUBLIC_KEY)
      .then(() => {
        setSending(false);
        setSubmitted(true);
      })
      .catch((err) => {
        setSending(false);
        setSendError("Failed to send message. Please try again or email us directly at support@veltromux.com.");
        console.error("EmailJS error:", err);
      });
  };

  return (
    <Layout>
      {/* ===== HERO ===== */}
      <section className={styles.hero}>
        <div className={styles.heroBg} />
        <div className="container">
          <div className={styles.heroContent}>
            <span className="section-tag" style={{ color: "#60a5fa" }}>
              <span className={styles.heroDot} />
              Global Enterprise Support
            </span>
            <h1 className={styles.heroTitle}>
              Let's build the{" "}
              <span className={styles.heroAccent}>future</span>
            </h1>
            <h1 className={styles.heroTitle2}>of your business.</h1>
            <p className={styles.heroSubtitle}>
              Tell us about your project or challenge. Our team of experts is ready to help you navigate the digital landscape.
            </p>
          </div>
        </div>
      </section>

      {/* ===== MAIN SECTION ===== */}
      <section className={styles.mainSection}>
        <div className="container">
          <div className={styles.mainGrid}>
            {/* ===== CONTACT FORM ===== */}
            <div className={styles.formWrapper}>
              <h2 className={styles.formTitle}>Send us a message</h2>
              <p className={styles.formSubtitle}>Fill out the form below and our team will get back to you shortly.</p>
              {!submitted ? (
                <form className={styles.form} onSubmit={handleSubmit}>
                  <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                      <label htmlFor="fullName" className={styles.label}>FULL NAME</label>
                      <input
                        id="fullName"
                        type="text"
                        name="fullName"
                        placeholder="John Doe"
                        className={styles.input}
                        value={formData.fullName}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <label htmlFor="company" className={styles.label}>COMPANY</label>
                      <input
                        id="company"
                        type="text"
                        name="company"
                        placeholder="Enterprise Inc."
                        className={styles.input}
                        value={formData.company}
                        onChange={handleChange}
                      />
                    </div>
                  </div>
                  <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                      <label htmlFor="email" className={styles.label}>WORK EMAIL</label>
                      <input
                        id="email"
                        type="email"
                        name="email"
                        placeholder="john@enterprise.com"
                        className={styles.input}
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <label htmlFor="phone" className={styles.label}>PHONE NUMBER</label>
                      <input
                        id="phone"
                        type="tel"
                        name="phone"
                        placeholder="+91 98903 44830"
                        className={styles.input}
                        value={formData.phone}
                        onChange={handleChange}
                      />
                    </div>
                  </div>
                  <div className={styles.formGroup}>
                    <label htmlFor="service" className={styles.label}>SERVICE INTEREST</label>
                    <select
                      id="service"
                      name="service"
                      className={styles.select}
                      value={formData.service}
                      onChange={handleChange}
                    >
                      <option value="">Select a service</option>
                      {services.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                  <div className={styles.bookingSection}>
                    <div className={styles.bookingLabel}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                      BOOK A DEMO (OPTIONAL)
                    </div>
                    <div className={styles.formRow}>
                      <div className={styles.formGroup}>
                        <label htmlFor="demoDate" className={styles.label}>PREFERRED DATE</label>
                        <input
                          id="demoDate"
                          type="date"
                          name="demoDate"
                          className={styles.input}
                          value={formData.demoDate}
                          min={todayIST}
                          onChange={handleChange}
                        />
                      </div>
                      <div className={styles.formGroup}>
                        <label htmlFor="demoTime" className={styles.label}>PREFERRED TIME (IST)</label>
                        <select
                          id="demoTime"
                          name="demoTime"
                          className={styles.select}
                          value={formData.demoTime}
                          onChange={handleChange}
                        >
                          <option value="">Select a time slot</option>
                          {timeSlots.map((slot) => (
                            <option key={slot} value={slot}>{slot}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>
                  <div className={styles.formGroup}>
                    <label htmlFor="message" className={styles.label}>YOUR MESSAGE</label>
                    <textarea
                      id="message"
                      name="message"
                      placeholder="Tell us about your project or inquiry..."
                      className={styles.textarea}
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  {sendError && (
                    <p className={styles.errorMsg}>{sendError}</p>
                  )}
                  <button type="submit" className={styles.submitBtn} disabled={sending}>
                    {sending ? (
                      <>
                        <span className={styles.spinner} />
                        Sending…
                      </>
                    ) : (
                      <>
                        Get in Touch
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                      </>
                    )}
                  </button>
                </form>
              ) : (
                <div className={styles.successMsg}>
                  <div className={styles.successIcon}>✓</div>
                  <h3>Message Received!</h3>
                  <p>Thank you, {formData.fullName}. Our team will contact you within 24 hours.</p>
                  {formData.demoDate && formData.demoTime && (
                    <div className={styles.successDemo}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                      Demo requested for <strong>{formData.demoDate}</strong> at <strong>{formData.demoTime}</strong>
                    </div>
                  )}
                </div>
              )}

            </div>

            {/* ===== RIGHT COLUMN ===== */}
            <div className={styles.rightCol}>
              {/* 24/7 Support Card */}
              <div className={styles.supportCard}>
                <div className={styles.supportLive}>
                  <span className={styles.liveDot} />
                  <span className={styles.liveText}>LIVE NOW</span>
                </div>
                <div className={styles.supportHeader}>
                  <div className={styles.supportIcon}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.4 19.79 19.79 0 0 1 1.61 4.8 2 2 0 0 1 3.58 2.62h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 10.2a16 16 0 0 0 6.06 6.06l.96-.96a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 17v-.08z"/></svg>
                  </div>
                  <div>
                    <h3 className={styles.supportTitle}>24/7 Technical Support</h3>
                    <p className={styles.supportDesc}>Critical infrastructure assistance anytime, anywhere.</p>
                  </div>
                </div>
                <div className={styles.supportHotline}>
                  <span className={styles.hotlineLabel}>Priority Hotline</span>
                  <span className={styles.hotlineNumber}>+91 98903 44830</span>
                </div>
                <div className={styles.supportEmail}>
                  <span className={styles.hotlineLabel}>Support Email</span>
                  <a href="mailto:support@veltromux.com" className={styles.hotlineEmail}>support@veltromux.com</a>
                </div>
                <a href="mailto:support@veltromux.com" className={styles.contactSupportBtn}>Contact Support →</a>
              </div>

              {/* Global Offices */}
              <div className={styles.officesSection}>
                <div className={styles.officesHeader}>
                  <h3 className={styles.officesTitle}>Global Offices</h3>
                  <a href="#map" className={styles.viewMapLink}>View on map →</a>
                </div>
                <div className={styles.officesList}>
                  {offices.map((office) => (
                    <div key={office.city} className={styles.officeCard}>
                      <div className={styles.officeFlag}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
                      </div>
                      <div className={styles.officeInfo}>
                        <h4 className={styles.officeCity}>{office.city}, {office.country}</h4>
                        <p className={styles.officeAddress}>{office.address}</p>
                        <a href={`tel:${office.phone.replace(/\s/g, "")}`} className={styles.officePhone}>{office.phone}</a>
                        <a href={`mailto:${office.email}`} className={styles.officeEmail}>{office.email}</a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* World Map Placeholder */}
              <div className={styles.mapPlaceholder} id="map">
                <div className={styles.mapDot} style={{ top: "35%", left: "22%" }} title="New York" />
                <div className={styles.mapDot} style={{ top: "30%", left: "48%" }} title="London" />
                <div className={styles.mapDot} style={{ top: "50%", left: "75%" }} title="Singapore" />
                <p className={styles.mapLabel}>Visualizing 11+ Integration Routes</p>
                <a href="#offices" className={styles.mapDirectoryLink}>Full Directory →</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className={styles.ctaSection}>
        <div className="container">
          <div className={styles.ctaBox}>
            <div className={styles.ctaLeft}>
              <h2 className={styles.ctaTitle}>Ready to accelerate your growth?</h2>
              <p className={styles.ctaSub}>Join 200+ global enterprises trusting VeltroMux with their digital infrastructure.</p>
            </div>
            <div className={styles.ctaActions}>
              <Link to="/contact" className="btn-primary">Book a Demo</Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ContactPage;

export const Head = () => <Seo title="Contact Us" description="Get in touch with VeltroMux. Schedule a free consultation, reach our 24/7 support, or visit one of our global offices." />;
