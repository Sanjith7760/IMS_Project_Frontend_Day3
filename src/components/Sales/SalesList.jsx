import React, { useState, useEffect } from 'react';
import { salesService } from '../../services/salesService';
import LoadingSpinner from '../Common/LoadingSpinner';

const SalesList = () => {
  const [sales, setSales] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSales();
  }, []);

  const loadSales = async () => {
    try {
      const response = await salesService.getSalesHistory();
      setSales(response.data);
    } catch (error) {
      console.error('Error loading sales:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="container-fluid">
      <div className="row">
        <div className="col-12">
          <div className="card shadow">
            <div className="card-header bg-success text-white d-flex justify-content-between align-items-center">
              <h4><i className="fas fa-receipt me-2"></i>Sales History</h4>
              <button className="btn btn-light btn-sm">
                <i className="fas fa-plus me-2"></i>New Sale
              </button>
            </div>
            <div className="card-body">
              <div className="table-responsive">
                <table className="table table-hover">
                  <thead className="table-dark">
                    <tr>
                      <th>Sale ID</th>
                      <th>Customer</th>
                      <th>Contact</th>
                      <th>Sale Date</th>
                      <th>Items</th>
                      <th>Total Amount</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sales.map(sale => (
                      <tr key={sale.id}>
                        <td><strong>#{sale.id}</strong></td>
                        <td>{sale.customerName || 'N/A'}</td>
                        <td>{sale.customerContact || 'N/A'}</td>
                        <td>{new Date(sale.saleDate).toLocaleDateString()}</td>
                        <td>
                          <span className="badge bg-info">
                            {sale.items?.length || 0} items
                          </span>
                        </td>
                        <td><strong>${sale.totalAmount.toFixed(2)}</strong></td>
                        <td>
                          <button className="btn btn-outline-primary btn-sm">
                            <i className="fas fa-eye me-1"></i>View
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

export default SalesList;