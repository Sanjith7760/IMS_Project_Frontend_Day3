import React from 'react';

const PurchaseOrderCard = ({ order, onApprove, onReceive, onView }) => {
  const getStatusBadge = (status) => {
    const statusClasses = {
      'PENDING': 'bg-warning text-dark',
      'APPROVED': 'bg-info',
      'RECEIVED': 'bg-success'
    };
    return `badge ${statusClasses[status] || 'bg-secondary'}`;
  };

  const userRole = localStorage.getItem('userRole');

  return (
    <div className="col-md-6 col-lg-4 mb-3">
      <div className="card h-100 border-primary">
        <div className="card-header bg-light">
          <div className="d-flex justify-content-between align-items-center">
            <h6 className="mb-0">Order #{order.id}</h6>
            <span className={getStatusBadge(order.status)}>
              {order.status}
            </span>
          </div>
        </div>
        <div className="card-body">
          <p><strong>Supplier:</strong> {order.supplier?.name || 'N/A'}</p>
          <p><strong>Date:</strong> {new Date(order.orderDate).toLocaleDateString()}</p>
          <p><strong>Total:</strong> ${order.totalAmount?.toFixed(2) || '0.00'}</p>
          <p><strong>Items:</strong> {order.items?.length || 0}</p>
        </div>
        <div className="card-footer bg-light">
          <div className="btn-group w-100" role="group">
            {order.status === 'PENDING' && userRole === 'ROLE_MANAGER' && (
              <button
                className="btn btn-success btn-sm"
                onClick={() => onApprove(order.id)}
              >
                Approve
              </button>
            )}
            {order.status === 'APPROVED' && userRole === 'ROLE_MANAGER' && (
              <button
                className="btn btn-primary btn-sm"
                onClick={() => onReceive(order.id)}
              >
                Receive
              </button>
            )}
            <button
              className="btn btn-outline-info btn-sm"
              onClick={() => onView(order)}
            >
              View Details
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PurchaseOrderCard;