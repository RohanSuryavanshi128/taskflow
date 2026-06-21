import React from 'react';

const TaskCard = ({ task, onClick }) => {
  const priorityClass = {
    Low: 'priority-low',
    Medium: 'priority-medium',
    High: 'priority-high'
  }[task.priority] || 'bg-secondary';

  const initials = task.assignedTo?.name ? task.assignedTo.name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2) : '?';

  return (
    <div className="task-card" role="button" tabIndex="0" onClick={onClick} onKeyDown={(e) => e.key === 'Enter' && onClick()}>
      <div className="d-flex justify-content-between align-items-start gap-2">
        <h6 className="task-title">{task.title}</h6>
        <span className={`priority-badge ${priorityClass}`}>{task.priority}</span>
      </div>
      {task.description && <p className="task-description">{task.description}</p>}
      <div className="task-meta">
        {task.dueDate ? <span>{new Date(task.dueDate).toLocaleDateString()}</span> : <span>No due date</span>}
        <div className="assignee">
          <span className="avatar avatar-sm">{initials}</span>
          <span>{task.assignedTo?.name || task.assignedTo?.email || 'Unassigned'}</span>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
