import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import * as api from '../services/api';
import TaskCard from '../components/TaskCard';
import './Dashboard.css';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [statsRes, tasksRes] = await Promise.all([
        api.getDashboardStats(),
        api.getMyTasks()
      ]);
      setStats(statsRes.data);
      setTasks(tasksRes.data);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="loading-spinner"></div>
        <p>Loading your dashboard...</p>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div className="welcome-section">
          <h1>Welcome back! 👋</h1>
          <p>Here's what's happening with your projects</p>
        </div>
        <div className="header-actions">
          <Link to="/projects" className="btn btn-primary">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
            New Project
          </Link>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="stats-section">
        <div className="stat-card-main total">
          <div className="stat-icon">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12v6.75c0 5.385 4.365 9.75 9.75 9.75s9.75-4.365 9.75-9.75V12" />
            </svg>
          </div>
          <div className="stat-info">
            <span className="stat-value">{stats?.totalProjects || 0}</span>
            <span className="stat-label">Total Projects</span>
          </div>
          <div className="stat-glow"></div>
        </div>
        
        <div className="stat-card-main tasks">
          <div className="stat-icon">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div className="stat-info">
            <span className="stat-value">{stats?.totalTasks || 0}</span>
            <span className="stat-label">Total Tasks</span>
          </div>
          <div className="stat-glow"></div>
        </div>
        
        <div className="stat-card-main completed">
          <div className="stat-icon">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
            </svg>
          </div>
          <div className="stat-info">
            <span className="stat-value">{stats?.completedTasks || 0}</span>
            <span className="stat-label">Completed</span>
          </div>
          <div className="stat-glow"></div>
        </div>
        
        <div className="stat-card-main overdue">
          <div className="stat-icon">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
            </svg>
          </div>
          <div className="stat-info">
            <span className="stat-value">{stats?.overdueTasks || 0}</span>
            <span className="stat-label">Overdue</span>
          </div>
          <div className="stat-glow"></div>
        </div>
      </div>

      {/* My Tasks Section */}
      <div className="tasks-section">
        <div className="section-header">
          <div className="section-title">
            <h2>My Tasks</h2>
            <span className="task-count">{tasks.length} tasks</span>
          </div>
          <Link to="/projects" className="view-all">View All</Link>
        </div>
        
        {tasks.length > 0 ? (
          <div className="tasks-grid">
            {tasks.slice(0, 6).map((task) => (
              <Link 
                key={task._id} 
                to={`/projects/${task.project?._id}`}
                className="task-card-link"
              >
                <div className={`task-card ${task.status}`}>
                  <div className="task-card-header">
                    <span className={`priority-dot ${task.priority}`}></span>
                    <span className={`status-tag ${task.status}`}>
                      {task.status === 'todo' ? 'To Do' : 
                       task.status === 'in-progress' ? 'In Progress' :
                       task.status === 'review' ? 'Review' : 'Done'}
                    </span>
                  </div>
                  <h3 className="task-title">{task.title}</h3>
                  <p className="task-project">{task.project?.name}</p>
                  <div className="task-card-footer">
                    <div className="task-meta">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                      </svg>
                      <span>{new Date(task.dueDate).toLocaleDateString()}</span>
                    </div>
                    {task.assignee && (
                      <div className="assignee-avatar">
                        {task.assignee.name?.charAt(0).toUpperCase()}
                      </div>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-icon">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3>No tasks yet</h3>
            <p>You don't have any tasks assigned. Start by creating a project!</p>
            <Link to="/projects" className="btn btn-primary">
              View Projects
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
