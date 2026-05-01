import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import * as api from '../services/api';
import { useAuth } from '../context/AuthContext';
import TaskCard from '../components/TaskCard';
import TaskForm from '../components/TaskForm';
import ProjectForm from '../components/ProjectForm';

const Project = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [showProjectModal, setShowProjectModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchData();
  }, [id]);

  const fetchData = async () => {
    try {
      const [projectRes, tasksRes] = await Promise.all([
        api.getProject(id),
        api.getTasks(id)
      ]);
      setProject(projectRes.data);
      setTasks(tasksRes.data);
      
      // Get users for the project
      const usersRes = await api.getUsers();
      setUsers(usersRes.data);
    } catch (error) {
      console.error('Error fetching project:', error);
      navigate('/projects');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteTask = async (taskId, e) => {
    e.stopPropagation();
    
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await api.deleteTask(id, taskId);
        fetchData();
      } catch (error) {
        console.error('Error deleting task:', error);
      }
    }
  };

  const handleEditTask = (task, e) => {
    e.stopPropagation();
    setEditingTask(task);
    setShowTaskModal(true);
  };

  const handleStatusChange = async (task, newStatus) => {
    try {
      await api.updateTask(id, task._id, { ...task, status: newStatus });
      fetchData();
    } catch (error) {
      console.error('Error updating task status:', error);
    }
  };

  const isOwner = project?.owner?._id === user?._id || user?.role === 'admin';

  const filteredTasks = tasks.filter(task => {
    if (filter === 'all') return true;
    return task.status === filter;
  });

  const columns = [
    { key: 'todo', label: 'To Do' },
    { key: 'in-progress', label: 'In Progress' },
    { key: 'review', label: 'Review' },
    { key: 'done', label: 'Done' }
  ];

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>{project?.name}</h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '4px' }}>
            {project?.description || 'No description'}
          </p>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          {isOwner && (
            <button 
              className="btn btn-secondary" 
              onClick={() => setShowProjectModal(true)}
            >
              Edit Project
            </button>
          )}
          <button 
            className="btn btn-primary" 
            onClick={() => {
              setEditingTask(null);
              setShowTaskModal(true);
            }}
          >
            + Add Task
          </button>
        </div>
      </div>

      <div className="tabs">
        <button 
          className={`tab ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All Tasks ({tasks.length})
        </button>
        {columns.map(col => (
          <button 
            key={col.key}
            className={`tab ${filter === col.key ? 'active' : ''}`}
            onClick={() => setFilter(col.key)}
          >
            {col.label} ({tasks.filter(t => t.status === col.key).length})
          </button>
        ))}
      </div>

      {filter === 'all' ? (
        <div className="task-board">
          {columns.map(col => (
            <div key={col.key} className="task-column">
              <h3>
                {col.label}
                <span className="task-count">
                  ({tasks.filter(t => t.status === col.key).length})
                </span>
              </h3>
              {tasks
                .filter(task => task.status === col.key)
                .map(task => (
                  <div key={task._id} style={{ marginBottom: '12px' }}>
                    <TaskCard 
                      task={task} 
                      onClick={() => handleEditTask(task, { stopPropagation: () => {} })}
                    />
                    {isOwner && (
                      <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
                        <button 
                          className="btn btn-sm btn-secondary"
                          onClick={(e) => handleEditTask(task, e)}
                        >
                          Edit
                        </button>
                        <button 
                          className="btn btn-sm btn-danger"
                          onClick={(e) => handleDeleteTask(task._id, e)}
                        >
                          Delete
                        </button>
                      </div>
                    )}
                  </div>
                ))}
            </div>
          ))}
        </div>
      ) : (
        <div className="task-list">
          {filteredTasks.map(task => (
            <div key={task._id}>
              <TaskCard 
                task={task} 
                onClick={() => handleEditTask(task, { stopPropagation: () => {} })}
              />
              {isOwner && (
                <div style={{ display: 'flex', gap: '8px', marginTop: '8px', marginBottom: '12px' }}>
                  <button 
                    className="btn btn-sm btn-secondary"
                    onClick={(e) => handleEditTask(task, e)}
                  >
                    Edit
                  </button>
                  <button 
                    className="btn btn-sm btn-danger"
                    onClick={(e) => handleDeleteTask(task._id, e)}
                  >
                    Delete
                  </button>
                </div>
              )}
            </div>
          ))}
          {filteredTasks.length === 0 && (
            <div className="empty-state">
              <p>No tasks in this status.</p>
            </div>
          )}
        </div>
      )}

      {showTaskModal && (
        <TaskForm 
          projectId={id}
          task={editingTask}
          users={users}
          onClose={() => {
            setShowTaskModal(false);
            setEditingTask(null);
          }}
          onSave={fetchData}
        />
      )}

      {showProjectModal && (
        <ProjectForm 
          project={project}
          onClose={() => setShowProjectModal(false)}
          onSave={fetchData}
        />
      )}
    </div>
  );
};

export default Project;
