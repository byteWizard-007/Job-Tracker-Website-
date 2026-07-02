import React from "react";
import styles from "./Resources.module.css";

const resources = [
  {
    title: "Resume Building Guide",
    description:
      "Learn how to create an ATS-friendly resume that stands out to recruiters and hiring managers."
  },
  {
    title: "Interview Preparation",
    description:
      "Master HR, Technical, and Behavioral interview rounds with practical preparation tips."
  },
  {
    title: "LinkedIn Optimization",
    description:
      "Build a professional LinkedIn profile that attracts recruiters and networking opportunities."
  },
  {
    title: "Portfolio Development",
    description:
      "Create impressive React, Full Stack, and UI/UX projects to strengthen your portfolio."
  },
  {
    title: "Networking Strategies",
    description:
      "Discover how to connect with professionals, alumni, and recruiters effectively."
  },
  {
    title: "Career Roadmap",
    description:
      "Step-by-step roadmap for freshers to become Frontend, Full Stack, or Software Engineers."
  }
];

const Resources = () => {
  return (
    <div className={styles.resources}>
      <section className={styles.hero}>
        <h1>Career Resources</h1>
        <p>
          Everything you need to prepare for jobs, interviews, networking, and
          career growth.
        </p>
      </section>

      <section className={styles.grid}>
        {resources.map((item, index) => (
          <div key={index} className={styles.card}>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <button>Read More</button>
          </div>
        ))}
      </section>

      <section className={styles.roadmap}>
        <h2>Freshers Roadmap 2026</h2>

        <div className={styles.steps}>
          <div className={styles.step}>
            <span>1</span>
            <h4>Learn Fundamentals</h4>
            <p>HTML, CSS, JavaScript, Git & GitHub.</p>
          </div>

          <div className={styles.step}>
            <span>2</span>
            <h4>Build Projects</h4>
            <p>Create real-world portfolio projects.</p>
          </div>

          <div className={styles.step}>
            <span>3</span>
            <h4>Learn React</h4>
            <p>Components, Hooks, Routing, APIs.</p>
          </div>

          <div className={styles.step}>
            <span>4</span>
            <h4>Apply Jobs</h4>
            <p>Track applications and prepare interviews.</p>
          </div>
        </div>
      </section>

      <section className={styles.tips}>
        <h2>Quick Career Tips</h2>

        <ul>
          <li>✔ Keep your resume updated.</li>
          <li>✔ Apply consistently every week.</li>
          <li>✔ Build projects and upload to GitHub.</li>
          <li>✔ Improve communication skills.</li>
          <li>✔ Practice mock interviews.</li>
          <li>✔ Optimize LinkedIn profile.</li>
        </ul>
      </section>
    </div>
  );
};

export default Resources;