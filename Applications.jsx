import React, { useState, useMemo } from 'react';
import { useJobs } from '../context/JobContext';
import { useToast } from '../context/ToastContext';
import Card from '../components/common/Card';
import Input from '../components/common/Input';
import Select from '../components/common/Select';
import Button from '../components/common/Button';
import { Search, Filter, Eye, Edit, Trash2, ArrowUpDown, ArrowUp, ArrowDown, ChevronLeft, ChevronRight } from 'lucide-react';
import styles from './Applications.module.css';

const Applications = () => {
  const { jobs, deleteJob } = useJobs();
  const { addToast } = useToast();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: 'dateApplied', direction: 'desc' });
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const handleDelete = (id, company) => {
    if (window.confirm(`Are you sure you want to delete your application for ${company}?`)) {
      deleteJob(id);
      addToast(`Application to ${company} deleted.`, 'info');
    }
  };

  const filteredAndSortedJobs = useMemo(() => {
    let result = [...jobs];

    // Search
    if (searchTerm) {
      const lowercasedSearch = searchTerm.toLowerCase();
      result = result.filter(job => 
        job.company.toLowerCase().includes(lowercasedSearch) || 
        job.role.toLowerCase().includes(lowercasedSearch)
      );
    }

    // Filter
    if (statusFilter) {
      result = result.filter(job => job.status === statusFilter);
    }

    // Sort
    result.sort((a, b) => {
      if (a[sortConfig.key] < b[sortConfig.key]) {
        return sortConfig.direction === 'asc' ? -1 : 1;
      }
      if (a[sortConfig.key] > b[sortConfig.key]) {
        return sortConfig.direction === 'asc' ? 1 : -1;
      }
      return 0;
    });

    return result;
  }, [jobs, searchTerm, statusFilter, sortConfig]);

  // Pagination
  const totalPages = Math.ceil(filteredAndSortedJobs.length / itemsPerPage) || 1;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentJobs = filteredAndSortedJobs.slice(startIndex, startIndex + itemsPerPage);

  const getSortIcon = (key) => {
    if (sortConfig.key !== key) return <ArrowUpDown size={14} className={styles.sortIcon} />;
    return sortConfig.direction === 'asc' ? <ArrowUp size={14} className={styles.sortIconActive} /> : <ArrowDown size={14} className={styles.sortIconActive} />;
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>My Applications</h1>
        <p className={styles.subtitle}>Manage and track all your job applications in one place.</p>
      </div>

      <Card className={styles.mainCard} noPadding>
        {/* Toolbar */}
        <div className={styles.toolbar}>
          <div className={styles.searchBox}>
            <Input 
              placeholder="Search company or role..." 
              value={searchTerm}
              onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
              icon={<Search size={16} />}
            />
          </div>
          <div className={styles.filters}>
            <Select 
              value={statusFilter}
              onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(1); }}
              options={[
                { value: '', label: 'All Statuses' },
                { value: 'Applied', label: 'Applied' },
                { value: 'Interview Scheduled', label: 'Interview Scheduled' },
                { value: 'Technical Round', label: 'Technical Round' },
                { value: 'HR Round', label: 'HR Round' },
                { value: 'Selected', label: 'Selected' },
                { value: 'Rejected', label: 'Rejected' }
              ]}
              icon={<Filter size={16} />}
            />
          </div>
        </div>

        {/* Table */}
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th onClick={() => handleSort('company')}>Company {getSortIcon('company')}</th>
                <th onClick={() => handleSort('role')}>Role {getSortIcon('role')}</th>
                <th onClick={() => handleSort('location')}>Location {getSortIcon('location')}</th>
                <th onClick={() => handleSort('dateApplied')}>Date Applied {getSortIcon('dateApplied')}</th>
                <th onClick={() => handleSort('status')}>Status {getSortIcon('status')}</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {currentJobs.length > 0 ? (
                currentJobs.map(job => (
                  <tr key={job.id} className={styles.tableRow}>
                    <td className={styles.companyCell}>
                      <div className={styles.companyIcon}>{job.company.charAt(0)}</div>
                      {job.company}
                    </td>
                    <td className={styles.roleCell}>{job.role}</td>
                    <td>{job.location}</td>
                    <td>{new Date(job.dateApplied).toLocaleDateString()}</td>
                    <td>
                      <span className={`${styles.statusBadge} ${styles[job.status.replace(/\s+/g, '')]}`}>
                        {job.status}
                      </span>
                    </td>
                    <td>
                      <div className={styles.actions}>
                        <button className={styles.actionBtn} title="View Details">
                          <Eye size={16} />
                        </button>
                        <button className={styles.actionBtn} title="Edit">
                          <Edit size={16} />
                        </button>
                        <button 
                          className={`${styles.actionBtn} ${styles.deleteBtn}`} 
                          title="Delete"
                          onClick={() => handleDelete(job.id, job.company)}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className={styles.emptyState}>
                    <p>No applications found matching your criteria.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className={styles.pagination}>
          <div className={styles.pageInfo}>
            Showing {filteredAndSortedJobs.length > 0 ? startIndex + 1 : 0} to {Math.min(startIndex + itemsPerPage, filteredAndSortedJobs.length)} of {filteredAndSortedJobs.length} results
          </div>
          <div className={styles.pageControls}>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
            >
              <ChevronLeft size={16} />
            </Button>
            <span className={styles.pageNumber}>Page {currentPage} of {totalPages}</span>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
            >
              <ChevronRight size={16} />
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Applications;
