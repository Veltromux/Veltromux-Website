import React from "react";
import { Link } from "gatsby";
import Layout from "../components/layout/Layout";
import Seo from "../components/Seo";
import { futureImg } from "../data/siteImages";
import * as styles from "./404.module.css";

const NotFoundPage = () => {
  return (
    <Layout>
      <section className={styles.wrap}>
        <div className={styles.inner}>
          <div className={styles.figure}>
            <img
              src={futureImg("404-abstract.jpg")}
              alt="Abstract 3D light sculpture"
              className={styles.image}
              loading="eager"
            />
          </div>
          <div className={styles.copy}>
            <div className={styles.code}>404</div>
            <h1 className={styles.title}>Page Not Found</h1>
            <p className={styles.desc}>
              The page you&apos;re looking for doesn&apos;t exist or has been moved.
            </p>
            <Link to="/" className={styles.link}>
              ← Back to Home
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default NotFoundPage;

export const Head = () => <Seo title="Page Not Found" />;
