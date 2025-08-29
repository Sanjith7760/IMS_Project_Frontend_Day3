import React from 'react';

const SalesCard = ({ sale, onView }) => {
  return (
    <div className="col-md-6 col-lg-4 mb-3">
      <div className="card h-100 border-success">
        <div className="card-header bg-light">
          <div className="d-flex justify-content-between align-items-center">
            <h6 className="mb-0">Sale #{sale.id}</h6>
            <small className="text-muted">
              {new Date(sale.saleDate).toLocaleDateString()}
            </small>
          </div>
        </div>
        <div className="card-body">
          <p><strong>Customer:</strong> {sale.customerName || 'Walk-in'}</p>
          <p><strong>Contact:</strong> {sale.customerContact || 'N/A'}</p>
          <p><strong>Items:</strong> {sale.items?.length || 0}</p>
          <p className="mb-0">
            <strong>Total: </strong>
            <span className="text-success fs-5">${sale.totalAmount.toFixed(2)}</span>
          </p>
        </div>
        <div className="card-footer bg-light">
          <button
            className="btn btn-outline-success btn-sm w-100"
            onClick={() => onView(sale)}
          >
            <i className="fas fa-eye me-2"></i>View Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default SalesCard;