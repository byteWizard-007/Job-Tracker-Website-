import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, TrendingUp, Users, Briefcase } from 'lucide-react';
import Button from '../components/common/Button';
import styles from './Home.module.css';

const Home = () => {
  return (
    <div className={styles.home}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <div className={styles.badge}>
            <span className={styles.badgePulse}></span>
            #1 Job Tracker for Students
          </div>
          <h1 className={styles.title}>
            Track Every Job Application With <span className={styles.highlight}>Confidence</span>
          </h1>
          <p className={styles.subtitle}>
            Organize applications, monitor interview progress, and stay focused on landing your dream job. The smartest way to manage your career journey.
          </p>
          <div className={styles.actions}>
            <Link to="/add-job">
              <Button size="lg" icon={<ArrowRight size={18} />}>
                Start Tracking
              </Button>
            </Link>
            <Link to="/dashboard">
              <Button variant="outline" size="lg">
                View Dashboard
              </Button>
            </Link>
          </div>
          
          <div className={styles.features}>
            <div className={styles.feature}>
              <CheckCircle2 size={16} className={styles.featureIcon} /> Free forever
            </div>
            <div className={styles.feature}>
              <CheckCircle2 size={16} className={styles.featureIcon} /> No credit card required
            </div>
          </div>
        </div>

        <div className={styles.heroVisual}>
          {/* Abstract SaaS Illustration using CSS */}
          <div className={styles.illustration}>
            <div className={styles.mockupContainer}>
              <div className={styles.mockupHeader}>
                <span className={styles.dot}></span>
                <span className={styles.dot}></span>
                <span className={styles.dot}></span>
              </div>
              <div className={styles.mockupBody}>
                <div className={styles.mockupSidebar}></div>
                <div className={styles.mockupContent}>
                  <div className={styles.mockupRow}>
                    <div className={styles.mockupCard}></div>
                    <div className={styles.mockupCard}></div>
                    <div className={styles.mockupCard}></div>
                  </div>
                  <div className={styles.mockupChart}></div>
                </div>
              </div>
            </div>
            
            {/* Floating Elements */}
            <div className={`${styles.floatingElement} ${styles.float1}`}>
              <div className={styles.floatIcon}><TrendingUp size={24} /></div>
              <div className={styles.floatText}>
                <strong>+24%</strong> Response Rate
              </div>
            </div>
            <div className={`${styles.floatingElement} ${styles.float2}`}>
              <div className={`${styles.floatIcon} ${styles.successIcon}`}><CheckCircle2 size={24} /></div>
              <div className={styles.floatText}>
                <strong>Interview Scheduled</strong> Google
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className={styles.statsSection}>
        <div className={styles.statsGrid}>
          <div className={styles.statItem}>
            <div className={styles.statIcon}><Briefcase size={24} /></div>
            <h3 className={styles.statNumber}>5000+</h3>
            <p className={styles.statLabel}>Applications Tracked</p>
          </div>
          <div className={styles.statItem}>
            <div className={styles.statIcon}><Users size={24} /></div>
            <h3 className={styles.statNumber}>1200+</h3>
            <p className={styles.statLabel}>Interviews Managed</p>
          </div>
          <div className={styles.statItem}>
            <div className={styles.statIcon}><TrendingUp size={24} /></div>
            <h3 className={styles.statNumber}>92%</h3>
            <p className={styles.statLabel}>User Satisfaction</p>
          </div>
          <div className={styles.statItem}>
            <div className={styles.statIcon}><CheckCircle2 size={24} /></div>
            <h3 className={styles.statNumber}>300+</h3>
            <p className={styles.statLabel}>Hiring Companies</p>
          </div>
        </div>
      </section>
<section className={styles.companies}>
  <h2>Trusted By Job Seekers Worldwide</h2>

  <div className={styles.companyGrid}>
    <span>Google</span>
    <span>Microsoft</span>
    <span>Amazon</span>
    <span>Infosys</span>
    <span>TCS</span>
    <span>Zoho</span>
    <span>Accenture</span>
    <span>Cognizant</span>
  </div>
</section>
<section className={styles.whyUs}>
  <h2>Why Choose JobTracker Pro?</h2>

  <div className={styles.featureGrid}>
    <div className={styles.featureCard}>
      <h3>Application Tracking</h3>
      <p>Track every application in one place.</p>
    </div>

    <div className={styles.featureCard}>
      <h3>Interview Management</h3>
      <p>Never miss an interview schedule.</p>
    </div>

    <div className={styles.featureCard}>
      <h3>Analytics Dashboard</h3>
      <p>Visualize your career progress.</p>
    </div>

    <div className={styles.featureCard}>
      <h3>Smart Insights</h3>
      <p>Understand your success rate.</p>
    </div>
  </div>
</section>

<section className={styles.howItWorks}>
  <h2>How It Works</h2>

  <div className={styles.steps}>
    <div className={styles.step}>
      <span>01</span>
      <h3>Add Application</h3>
      <p>Save company details instantly.</p>
    </div>

    <div className={styles.step}>
      <span>02</span>
      <h3>Track Progress</h3>
      <p>Monitor interview stages.</p>
    </div>

    <div className={styles.step}>
      <span>03</span>
      <h3>Get Insights</h3>
      <p>Improve your job search strategy.</p>
    </div>
  </div>
</section>
<section className={styles.dashboardPreview}>
  <div className={styles.previewContent}>
    <div>
      <h2>Beautiful Analytics Dashboard</h2>

      <p>
        Get complete visibility into applications,
        interviews, offers, and rejections.
      </p>

      <Button>
        Explore Dashboard
      </Button>
    </div>

    <div className={styles.previewImage}>
      <img
        src="https://images.unsplash.com/photo-1551288049-bebda4e38f71"
        alt="dashboard"
      />
    </div>
  </div>
</section>
<section className={styles.testimonials}>
  <h2>Success Stories</h2>

  <div className={styles.testimonialGrid}>
    <div className={styles.testimonial}>
      <p>
        "JobTracker helped me organize 50+ applications."
      </p>
      <h4>Arun K</h4>
      <span>Frontend Developer</span>
    </div>

    <div className={styles.testimonial}>
      <p>
        "The analytics section improved my interview rate."
      </p>
      <h4>Priya S</h4>
      <span>Software Engineer</span>
    </div>

    <div className={styles.testimonial}>
      <p>
        "Perfect tool for freshers."
      </p>
      <h4>Rahul M</h4>
      <span>React Developer</span>
    </div>
  </div>
</section>
<section className={styles.resourcesSection}>
  <h2>Free Career Resources</h2>

  <div className={styles.resourceCards}>
    <div className={styles.resource}>
      Resume Templates
    </div>

    <div className={styles.resource}>
      Interview Questions
    </div>

    <div className={styles.resource}>
      LinkedIn Optimization
    </div>

    <div className={styles.resource}>
      Portfolio Guide
    </div>
  </div>
</section>
<section className={styles.cta}>
  <h2>
    Ready To Land Your Dream Job?
  </h2>

  <p>
    Join thousands of job seekers using JobTracker Pro.
  </p>

  <Link to="/add-job">
    <Button size="lg">
      Start Tracking Today
    </Button>
  </Link>
</section>

    </div>
  );
};

export default Home;
