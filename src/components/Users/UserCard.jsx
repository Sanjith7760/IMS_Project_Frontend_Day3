import React from 'react';

const UserCard = ({ user, onEdit, onDelete }) => {
  const getRoleBadge = (role) => {
    const roleClasses = {
      'ADMIN': 'bg-danger',
      'MANAGER': 'bg-warning text-dark',
      'SALES': 'bg-info'
    };
    return `badge ${roleClasses[role] || 'bg-secondary'}`;
  };

  return (
    <div className="col-md-6 col-lg-4 mb-3">
      <div className="card h-100 border-primary">
        <div className="card-header bg-light">
          <div className="d-flex justify-content-between align-items-center">
            <h6 className="mb-0">
              <i className="fas fa-user me-2"></i>{user.username}
            </h6>
            <span className={getRoleBadge(user.role)}>
              {user.role}
            </span>
          </div>
        </div>
        <div className="card-body">
          <p><strong>User ID:</strong> {user.id}</p>
          <p><strong>Role:</strong> {user.role}</p>
        </div>
        <div className="card-footer bg-light">
          <div className="btn-group w-100" role="group">
            <button
              className="btn btn-outline-primary btn-sm"
              onClick={() => onEdit(user)}
            >
              <i className="fas fa-edit me-1"></i>Edit
            </button>
            <button
              className="btn btn-outline-danger btn-sm"
              onClick={() => onDelete(user.id)}
            >
              <i className="fas fa-trash me-1"></i>Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserCard;