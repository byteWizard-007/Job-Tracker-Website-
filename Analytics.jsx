import React, { useMemo } from 'react';
import { useJobs } from '../context/JobContext';
import Card from '../components/common/Card';
import StatCard from '../components/dashboard/StatCard';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line, AreaChart, Area
} from 'recharts';
import { Target, TrendingUp, Briefcase, Award } from 'lucide-react';
import styles from './Analytics.module.css';

const COLORS = ['#4F46E5', '#22C55E', '#F59E0B', '#EF4444', '#818CF8', '#A78BFA'];

const Analytics = () => {
  const { jobs } = useJobs();

  // 1. Applications Per Month Data
  const appsPerMonth = useMemo(() => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const data = months.map(name => ({ name, count: 0 }));
    
    jobs.forEach(job => {
      if (job.dateApplied) {
        const date = new Date(job.dateApplied);
        const monthIndex = date.getMonth();
        data[monthIndex].count += 1;
      }
    });
    
    // Only return months up to current or where there is data, or just all for mock
    return data;
  }, [jobs]);

  // 2. Status Distribution Data
  const statusDistribution = useMemo(() => {
    const data = {};
    jobs.forEach(job => {
      data[job.status] = (data[job.status] || 0) + 1;
    });
    return Object.keys(data).map(key => ({ name: key, value: data[key] }));
  }, [jobs]);

  // 3. Top Locations
  const locationData = useMemo(() => {
    const data = {};
    jobs.forEach(job => {
      // simplified location grouping (e.g. Remote, San Francisco, etc.)
      const loc = job.location.split(',')[0]; 
      data[loc] = (data[loc] || 0) + 1;
    });
    return Object.keys(data)
      .map(key => ({ name: key, count: data[key] }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5); // top 5
  }, [jobs]);

  // 4. KPI Calcs
  const stats = useMemo(() => {
    const total = jobs.length;
    const active = jobs.filter(j => !['Rejected', 'Selected'].includes(j.status)).length;
    const responseRate = total > 0 ? Math.round(((total - jobs.filter(j => j.status === 'Applied').length) / total) * 100) : 0;
    const offers = jobs.filter(j => j.status === 'Selected').length;

    return { total, active, responseRate, offers };
  }, [jobs]);

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Analytics Overview</h1>
        <p className={styles.subtitle}>Deep dive into your job search performance and metrics.</p>
      </div>

      <div className={styles.statsGrid}>
        <StatCard 
          title="Total Applications" 
          value={stats.total} 
          icon={<Briefcase size={24} />} 
          color="primary"
        />
        <StatCard 
          title="Active Processes" 
          value={stats.active} 
          icon={<TrendingUp size={24} />} 
          color="warning"
        />
        <StatCard 
          title="Response Rate" 
          value={`${stats.responseRate}%`} 
          icon={<Target size={24} />} 
          color="secondary"
        />
        <StatCard 
          title="Total Offers" 
          value={stats.offers} 
          icon={<Award size={24} />} 
          color="success"
        />
      </div>

      <div className={styles.chartsGrid}>
        {/* Applications over time */}
        <Card className={styles.chartCard}>
          <h3 className={styles.chartTitle}>Applications Over Time</h3>
          <div className={styles.chartWrapper}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={appsPerMonth}>
                <defs>
                  <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#4F46E5" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#475569'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#475569'}} />
                <RechartsTooltip 
                  contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                />
                <Area type="monotone" dataKey="count" stroke="#4F46E5" strokeWidth={3} fillOpacity={1} fill="url(#colorCount)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Status Distribution */}
        <Card className={styles.chartCard}>
          <h3 className={styles.chartTitle}>Pipeline Status</h3>
          <div className={styles.chartWrapper}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {statusDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <RechartsTooltip 
                  contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className={styles.legend}>
            {statusDistribution.map((entry, index) => (
              <div key={entry.name} className={styles.legendItem}>
                <span className={styles.legendColor} style={{ backgroundColor: COLORS[index % COLORS.length] }}></span>
                <span className={styles.legendLabel}>{entry.name}</span>
                <span className={styles.legendValue}>{entry.value}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Top Locations */}
        <Card className={styles.chartCard}>
          <h3 className={styles.chartTitle}>Top Hiring Locations</h3>
          <div className={styles.chartWrapper}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={locationData} layout="vertical" margin={{ top: 5, right: 30, left: 40, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#E2E8F0" />
                <XAxis type="number" axisLine={false} tickLine={false} tick={{fill: '#475569'}} />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{fill: '#475569', fontSize: 12}} width={80} />
                <RechartsTooltip 
                  cursor={{fill: '#F8FAFC'}}
                  contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                />
                <Bar dataKey="count" fill="#818CF8" radius={[0, 4, 4, 0]} barSize={24} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
        
        {/* Career Insights */}
        <Card className={`${styles.chartCard} ${styles.insightsCard}`}>
          <h3 className={styles.chartTitle}>AI Career Insights</h3>
          <div className={styles.insightsList}>
            <div className={styles.insightItem}>
              <div className={`${styles.insightIcon} ${styles.insightSuccess}`}><TrendingUp size={20} /></div>
              <div>
                <h4>Great Response Rate</h4>
                <p>Your response rate of {stats.responseRate}% is above average. Keep tailoring your resume to the job descriptions.</p>
              </div>
            </div>
            <div className={styles.insightItem}>
              <div className={`${styles.insightIcon} ${styles.insightWarning}`}><Target size={20} /></div>
              <div>
                <h4>System Design Practice</h4>
                <p>You have dropped off at the Technical Round 2 times. We recommend reviewing System Design fundamentals.</p>
              </div>
            </div>
            <div className={styles.insightItem}>
              <div className={`${styles.insightIcon} ${styles.insightPrimary}`}><Briefcase size={20} /></div>
              <div>
                <h4>Focus on Remote Roles</h4>
                <p>70% of your interviews are for remote positions. Highlight your async communication skills in your next interviews.</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Analytics;
