import React, { useMemo } from 'react';
import { useJobs } from '../context/JobContext';
import StatCard from '../components/dashboard/StatCard';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import { Briefcase, Calendar, CheckCircle2, XCircle, TrendingUp, ArrowRight, ExternalLink } from 'lucide-react';
import { upcomingInterviews } from '../utils/mockData'; // we can just use the mock interviews
import { Link } from 'react-router-dom';
import styles from './Dashboard.module.css';

const Dashboard = () => {
  const { jobs } = useJobs();

  const stats = useMemo(() => {
    const total = jobs.length;
    const interviews = jobs.filter(j => j.status === 'Interview Scheduled' || j.status === 'Technical Round' || j.status === 'HR Round').length;
    const offers = jobs.filter(j => j.status === 'Selected').length;
    const rejections = jobs.filter(j => j.status === 'Rejected').length;
    const successRate = total > 0 ? Math.round((offers / (offers + rejections || 1)) * 100) : 0;

    return { total, interviews, offers, rejections, successRate };
  }, [jobs]);

  // Recent activity (last 4 jobs added/updated)
  const recentActivity = [...jobs].sort((a, b) => new Date(b.dateApplied) - new Date(a.dateApplied)).slice(0, 4);

  return (
    <div className={styles.dashboard}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Welcome back, Alex!</h1>
          <p className={styles.subtitle}>Here is what's happening with your job search today.</p>
        </div>
        <Link to="/add-job">
          <Button icon={<Briefcase size={18} />}>Add New Job</Button>
        </Link>
      </div>

      <div className={styles.statsGrid}>
        <StatCard 
          title="Total Applications" 
          value={stats.total} 
          icon={<Briefcase size={24} />} 
          color="primary"
          trend="up"
          trendValue="12%"
        />
        <StatCard 
          title="Interviews Scheduled" 
          value={stats.interviews} 
          icon={<Calendar size={24} />} 
          color="warning"
          trend="up"
          trendValue="2"
        />
        <StatCard 
          title="Offers Received" 
          value={stats.offers} 
          icon={<CheckCircle2 size={24} />} 
          color="success"
        />
        <StatCard 
          title="Rejections" 
          value={stats.rejections} 
          icon={<XCircle size={24} />} 
          color="danger"
        />
      </div>

      <div className={styles.mainGrid}>
        <div className={styles.leftCol}>
          <Card className={styles.sectionCard}>
            <div className={styles.sectionHeader}>
              <h3 className={styles.sectionTitle}>Recent Activity</h3>
              <Link to="/applications" className={styles.viewAll}>View All</Link>
            </div>
            
            {recentActivity.length > 0 ? (
              <div className={styles.activityList}>
                {recentActivity.map(job => (
                  <div key={job.id} className={styles.activityItem}>
                    <div className={styles.activityIcon}>
                      <Briefcase size={20} />
                    </div>
                    <div className={styles.activityDetails}>
                      <div className={styles.activityTop}>
                        <span className={styles.activityCompany}>{job.company}</span>
                        <span className={styles.activityDate}>{new Date(job.dateApplied).toLocaleDateString()}</span>
                      </div>
                      <div className={styles.activityBottom}>
                        <span className={styles.activityRole}>{job.role}</span>
                        <span className={`${styles.statusBadge} ${styles[job.status.replace(/\s+/g, '')]}`}>
                          {job.status}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className={styles.emptyState}>
                <p>No recent activity. Start applying!</p>
              </div>
            )}
          </Card>

          <Card className={styles.sectionCard}>
            <div className={styles.sectionHeader}>
              <h3 className={styles.sectionTitle}>Upcoming Interviews</h3>
              <Link to="/interviews" className={styles.viewAll}>View Calendar</Link>
            </div>
            
            <div className={styles.interviewList}>
              {upcomingInterviews.slice(0, 3).map(interview => (
                <div key={interview.id} className={styles.interviewCard}>
                  <div className={styles.interviewDate}>
                    <span className={styles.day}>{new Date(interview.date).getDate()}</span>
                    <span className={styles.month}>{new Date(interview.date).toLocaleString('default', { month: 'short' })}</span>
                  </div>
                  <div className={styles.interviewInfo}>
                    <h4>{interview.company} - {interview.role}</h4>
                    <p>{interview.type} • {new Date(interview.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                  </div>
                  <a href={interview.link} target="_blank" rel="noreferrer" className={styles.joinBtn}>
                    <ExternalLink size={16} /> Join
                  </a>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div className={styles.rightCol}>
          <Card className={styles.sectionCard}>
            <h3 className={styles.sectionTitle}>Career Progress</h3>
            
            <div className={styles.progressWidget}>
              <div className={styles.circularProgress}>
                <svg viewBox="0 0 36 36" className={styles.circularSvg}>
                  <path
                    className={styles.circleBg}
                    d="M18 2.0845
                      a 15.9155 15.9155 0 0 1 0 31.831
                      a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  <path
                    className={styles.circle}
                    strokeDasharray={`${stats.successRate || 0}, 100`}
                    d="M18 2.0845
                      a 15.9155 15.9155 0 0 1 0 31.831
                      a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  <text x="18" y="20.35" className={styles.percentage}>{stats.successRate || 0}%</text>
                </svg>
              </div>
              <p className={styles.progressLabel}>Success Rate</p>
              <p className={styles.progressDesc}>Based on offers vs rejections</p>
              
              <Link to="/analytics" className={styles.fullReportBtn}>
                View Full Analytics <ArrowRight size={16} />
              </Link>
            </div>
          </Card>
          
          <Card className={`${styles.sectionCard} ${styles.premiumCard}`}>
             <div className={styles.premiumContent}>
                <div className={styles.premiumIcon}><TrendingUp size={24} /></div>
                <h4>Upgrade to JobTracker Premium</h4>
                <p>Get AI-powered resume reviews and unlimited interview tracking.</p>
                <Button variant="secondary" fullWidth className={styles.upgradeBtn}>Upgrade Now</Button>
             </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
