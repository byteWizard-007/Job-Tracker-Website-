import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useJobs } from '../context/JobContext';
import { useToast } from '../context/ToastContext';
import Card from '../components/common/Card';
import Input from '../components/common/Input';
import Select from '../components/common/Select';
import Button from '../components/common/Button';
import { Building2, Briefcase, MapPin, DollarSign, Calendar, FileText, CheckCircle } from 'lucide-react';
import styles from './AddJob.module.css';

const JOB_TYPES = [
  { value: 'Full-time', label: 'Full-time' },
  { value: 'Part-time', label: 'Part-time' },
  { value: 'Contract', label: 'Contract' },
  { value: 'Internship', label: 'Internship' },
  { value: 'Freelance', label: 'Freelance' }
];

const WORK_MODES = [
  { value: 'Remote', label: 'Remote' },
  { value: 'Hybrid', label: 'Hybrid' },
  { value: 'On-site', label: 'On-site' }
];

const STATUSES = [
  { value: 'Applied', label: 'Applied' },
  { value: 'Interview Scheduled', label: 'Interview Scheduled' },
  { value: 'Technical Round', label: 'Technical Round' },
  { value: 'HR Round', label: 'HR Round' },
  { value: 'Selected', label: 'Selected' },
  { value: 'Rejected', label: 'Rejected' }
];

const initialFormState = {
  company: '',
  role: '',
  location: '',
  salary: '',
  dateApplied: new Date().toISOString().split('T')[0],
  type: '',
  workMode: '',
  status: 'Applied',
  notes: ''
};

const AddJob = () => {
  const [formData, setFormData] = useState(initialFormState);
  const [errors, setErrors] = useState({});
  const { addJob } = useJobs();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const validate = () => {
    const newErrors = {};
    if (!formData.company.trim()) newErrors.company = 'Company name is required';
    if (!formData.role.trim()) newErrors.role = 'Job role is required';
    if (!formData.location.trim()) newErrors.location = 'Location is required';
    if (!formData.type) newErrors.type = 'Please select a job type';
    if (!formData.workMode) newErrors.workMode = 'Please select a work mode';
    if (!formData.dateApplied) newErrors.dateApplied = 'Application date is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
    if (errors[id]) {
      setErrors(prev => ({ ...prev, [id]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      addJob(formData);
      addToast('Application saved successfully!', 'success');
      navigate('/applications');
    } else {
      addToast('Please fill in all required fields.', 'error');
    }
  };

  const handleReset = () => {
    setFormData(initialFormState);
    setErrors({});
  };

  return (
    <div className={styles.addJobContainer}>
      <div className={styles.header}>
        <h1 className={styles.title}>Add New Application</h1>
        <p className={styles.subtitle}>Keep track of a new opportunity by adding it to your dashboard.</p>
      </div>

      <Card className={styles.formCard}>
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formSection}>
            <h3 className={styles.sectionTitle}>Basic Information</h3>
            <div className={styles.grid}>
              <Input
                id="company"
                label="Company Name *"
                placeholder="e.g. Google, Meta"
                value={formData.company}
                onChange={handleChange}
                error={errors.company}
                icon={<Building2 size={16} />}
              />
              <Input
                id="role"
                label="Job Role *"
                placeholder="e.g. Frontend Developer"
                value={formData.role}
                onChange={handleChange}
                error={errors.role}
                icon={<Briefcase size={16} />}
              />
            </div>
            
            <div className={styles.grid}>
              <Input
                id="location"
                label="Location *"
                placeholder="e.g. San Francisco, CA or Remote"
                value={formData.location}
                onChange={handleChange}
                error={errors.location}
                icon={<MapPin size={16} />}
              />
              <Input
                id="salary"
                label="Salary Range (Optional)"
                placeholder="e.g. $120k - $150k"
                value={formData.salary}
                onChange={handleChange}
                icon={<DollarSign size={16} />}
              />
            </div>
          </div>

          <div className={styles.formSection}>
            <h3 className={styles.sectionTitle}>Application Details</h3>
            <div className={styles.grid}>
              <Select
                id="type"
                label="Job Type *"
                value={formData.type}
                onChange={handleChange}
                error={errors.type}
                options={JOB_TYPES}
              />
              <Select
                id="workMode"
                label="Work Mode *"
                value={formData.workMode}
                onChange={handleChange}
                error={errors.workMode}
                options={WORK_MODES}
              />
            </div>

            <div className={styles.grid}>
              <Input
                id="dateApplied"
                type="date"
                label="Date Applied *"
                value={formData.dateApplied}
                onChange={handleChange}
                error={errors.dateApplied}
                icon={<Calendar size={16} />}
              />
              <Select
                id="status"
                label="Current Status"
                value={formData.status}
                onChange={handleChange}
                options={STATUSES}
              />
            </div>
          </div>

          <div className={styles.formSection}>
            <h3 className={styles.sectionTitle}>Additional Notes</h3>
            <div className={styles.textareaWrapper}>
              <label htmlFor="notes" className={styles.label}>Notes (Optional)</label>
              <textarea
                id="notes"
                className={styles.textarea}
                placeholder="Add recruiter contact info, interview links, or things to remember..."
                value={formData.notes}
                onChange={handleChange}
                rows={4}
              ></textarea>
            </div>
          </div>

          <div className={styles.actions}>
            <Button type="button" variant="ghost" onClick={handleReset}>
              Reset Form
            </Button>
            <Button type="submit" icon={<CheckCircle size={18} />}>
              Save Application
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};

export default AddJob;
