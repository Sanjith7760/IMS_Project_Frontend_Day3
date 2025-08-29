import React from 'react';

const SupplierCard = ({ supplier, onEdit, onDelete }) => {
  return (
    <div className="col-md-6 col-lg-4 mb-3">
      <div className="card h-100 border-warning">
        <div className="card-header bg-warning text-dark">
          <h6 className="mb-0">
            <i className="fas fa-truck me-2"></i>{supplier.name}
          </h6>
        </div>
        <div className="card-body">
          <p><strong>Contact:</strong> {supplier.contact || 'N/A'}</p>
          <p><strong>Address:</strong> {supplier.address || 'N/A'}</p>
        </div>
        <div className="card-footer bg-light">
          <div className="btn-group w-100" role="group">
            <button
              className="btn btn-outline-primary btn-sm"
              onClick={() => onEdit(supplier)}
            >
              <i className="fas fa-edit me-1"></i>Edit
            </button>
            <button
              className="btn btn-outline-danger btn-sm"
              onClick={() => onDelete(supplier.id)}
            >
              <i className="fas fa-trash me-1"></i>Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SupplierCard;