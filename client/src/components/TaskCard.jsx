const TaskCard = ({ task, onClick }) => {
  const getInitials = (name) => {
    return name ? name.split(' ').map(n => n[0]).join('').toUpperCase() : '?';
  };

  const formatDate = (date) => {
    if (!date) return null;
    const d = new Date(date);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && task.status !== 'done';

  return (
    <div className="task-item" onClick={onClick}>
      <div className="header">
        <span className="title">{task.title}</span>
      </div>
      
      <span className={`status-badge ${task.status}`}>
        {task.status === 'in-progress' ? 'In Progress' : 
         task.status === 'todo' ? 'To Do' : 
         task.status === 'review' ? 'Review' : 'Done'}
      </span>
      
      <span className={`priority-badge ${task.priority}`}>
        {task.priority}
      </span>
      
      <div className="meta">
        {task.assignee?.name && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <div className="avatar-sm">{getInitials(task.assignee.name)}</div>
            <span>{task.assignee.name}</span>
          </div>
        )}
        
        {task.dueDate && (
          <div className={`due-date ${isOverdue ? 'overdue' : ''}`}>
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
            </svg>
            {formatDate(task.dueDate)}
            {isOverdue && ' (Overdue)'}
          </div>
        )}
      </div>
    </div>
  );
};

export default TaskCard;
