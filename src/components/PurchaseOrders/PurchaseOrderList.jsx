import React, { useState, useEffect } from 'react';
import { purchaseOrderService } from '../../services/purchaseOrderService';
import LoadingSpinner from '../Common/LoadingSpinner';

const PurchaseOrderList = () => {
  const [purchaseOrders, setPurchaseOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const userRole = localStorage.getItem('userRole');

  useEffect(() => {
    loadPurchaseOrders();
  }, []);

  const loadPurchaseOrders = async () => {
    try {
      const response = await purchaseOrderService.getAllPurchaseOrders();
      setPurchaseOrders(response.data);
    } catch (error) {
      console.error('Error loading purchase orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (id) => {
    try {
      await purchaseOrderService.approvePurchaseOrder(id);
      loadPurchaseOrders();
    } catch (error) {
      console.error('Error approving purchase order:', error);
    }
  };

  const handleReceive = async (id) => {
    try {
      await purchaseOrderService.receivePurchaseOrder(id);
      loadPurchaseOrders();
    } catch (error) {
      console.error('Error receiving purchase order:', error);
    }
  };

  const getStatusBadge = (status) => {
    const statusClasses = {
      'PENDING': 'bg-warning text-dark',
      'APPROVED': 'bg-info',
      'RECEIVED': 'bg-success'
    };
    return `badge ${statusClasses[status] || 'bg-secondary'}`;
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="container-fluid">
      <div className="row">
        <div className="col-12">
          <div className="card shadow">
            <div className="card-header bg-info text-white d-flex justify-content-between align-items-center">
              <h4><i className="fas fa-shopping-cart me-2"></i>Purchase Orders</h4>
              {userRole === 'ROLE_ADMIN' && (
                <button className="btn btn-light btn-sm">
                  <i className="fas fa-plus me-2"></i>New Order
                </button>
              )}
            </div>
            <div className="card-body">
              <div className="table-responsive">
                <table className="table table-hover">
                  <thead className="table-dark">
                    <tr>
                      <th>Order ID</th>
                      <th>Supplier</th>
                      <th>Order Date</th>
                      <th>Total Amount</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {purchaseOrders.map(order => (
                      <tr key={order.id}>
                        <td><strong>#{order.id}</strong></td>
                        <td>{order.supplier?.name || 'N/A'}</td>
                        <td>{new Date(order.orderDate).toLocaleDateString()}</td>
                        <td>${order.totalAmount?.toFixed(2) || '0.00'}</td>
                        <td>
                          <span className={getStatusBadge(order.status)}>
                            {order.status}
                          </span>
                        </td>
                        <td>
                          {order.status === 'PENDING' && userRole === 'ROLE_MANAGER' && (
                            <button
                              className="btn btn-success btn-sm me-2"
                              onClick={() => handleApprove(order.id)}
                            >
                              Approve
                            </button>
                          )}
                          {order.status === 'APPROVED' && userRole === 'ROLE_MANAGER' && (
                            <button
                              className="btn btn-primary btn-sm me-2"
                              onClick={() => handleReceive(order.id)}
                            >
                              Receive
                            </button>
                          )}
                          <button className="btn btn-outline-info btn-sm">
                            View
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PurchaseOrderList;