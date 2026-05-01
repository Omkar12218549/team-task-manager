import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import * as api from '../services/api';
import ProjectForm from '../components/ProjectForm';

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const { data } = await api.getProjects();
      setProjects(data);
    } catch (error) {
      console.error('Error fetching projects:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (window.confirm('Are you sure you want to delete this project? All tasks will be deleted.')) {
      try {
        await api.deleteProject(id);
        fetchProjects();
      } catch (error) {
        console.error('Error deleting project:', error);
      }
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <div className="page-header">
        <h1>Projects</h1>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          + New Project
        </button>
      </div>

      {projects.length > 0 ? (
        <div className="projects-grid">
          {projects.map((project) => (
            <Link 
              key={project._id} 
              to={`/projects/${project._id}`}
              style={{ textDecoration: 'none' }}
            >
              <div className="project-card">
                <h3>{project.name}</h3>
                <p className="description">
                  {project.description || 'No description'}
                </p>
                <div className="meta">
                  <span>{project.members?.length || 0} members</span>
                  <span>Created {formatDate(project.createdAt)}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="card">
          <div className="empty-state">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12.75V12A2.25 2.25 0 014.5 9.75h15A2.25 2.25 0 0121.75 12v.75m-8.69-6.44l-2.12-2.12a1.5 1.5 0 00-1.061-1.064H5.25c-.621 0-1.125.504-1.125 1.125v4.59M2.25 12a2.25 2.25 0 012.25-2.25H15A2.25 2.25 0 0119.5 12v.75a2.25 2.25 0 01-2.22 2.25H5.47a2.25 2.25 0 01-2.22-2.22V12z" />
            </svg>
            <h3>No projects yet</h3>
            <p>Create your first project to get started.</p>
            <button className="btn btn-primary" onClick={() => setShowModal(true)}>
              Create Project
            </button>
          </div>
        </div>
      )}

      {showModal && (
        <ProjectForm 
          onClose={() => setShowModal(false)} 
          onSave={fetchProjects} 
        />
      )}
    </div>
  );
};

export default Projects;
