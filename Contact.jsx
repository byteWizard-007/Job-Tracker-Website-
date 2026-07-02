import React from "react";
import styles from "./contact.module.css";

const faqs = [
  {
    question: "How does JobTracker Pro work?",
    answer:
      "You can track all your job applications, interview schedules, and application statuses in one place."
  },
  {
    question: "Is JobTracker Pro free?",
    answer:
      "Yes, this frontend demo version is completely free for students and freshers."
  },
  {
    question: "Can I track multiple applications?",
    answer:
      "Yes, you can manage unlimited job applications and organize them efficiently."
  },
  {
    question: "Does my data get saved?",
    answer:
      "Yes, data is stored locally in your browser using LocalStorage."
  }
];

const Contact = () => {
  return (
    <div className={styles.contactPage}>
      {/* Hero */}
      <section className={styles.hero}>
        <h1>Contact Us</h1>
        <p>
          Have questions, feedback, or suggestions? We'd love to hear from you.
        </p>
      </section>

      {/* Contact Cards */}
      <section className={styles.cards}>
        <div className={styles.card}>
          <h3>Email</h3>
          <p>support@jobtrackerpro.com</p>
        </div>

        <div className={styles.card}>
          <h3>Phone</h3>
          <p>+91 98765 43210</p>
        </div>

        <div className={styles.card}>
          <h3>Location</h3>
          <p>Coimbatore, Tamil Nadu</p>
        </div>
      </section>

      {/* Contact Form */}
      <section className={styles.formSection}>
        <div className={styles.formCard}>
          <h2>Send Us a Message</h2>

          <form>
            <input type="text" placeholder="Your Name" />

            <input type="email" placeholder="Your Email" />

            <input type="text" placeholder="Subject" />

            <textarea
              rows="6"
              placeholder="Write your message here..."
            ></textarea>

            <button type="submit">
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* FAQ */}
      <section className={styles.faqSection}>
        <h2>Frequently Asked Questions</h2>

        <div className={styles.faqGrid}>
          {faqs.map((faq, index) => (
            <div key={index} className={styles.faqCard}>
              <h3>{faq.question}</h3>
              <p>{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Contact;