import React, { useState, useEffect } from 'react';
import { inventoryService } from '../../services/inventoryService';

const StockAlert = () => {
  const [lowStockProducts, setLowStockProducts] = useState([]);
  const [threshold, setThreshold] = useState(10);

  useEffect(() => {
    loadLowStockProducts();
  }, [threshold]);

  const loadLowStockProducts = async () => {
    try {
      const response = await inventoryService.getLowStockProducts(threshold);
      setLowStockProducts(response.data);
    } catch (error) {
      console.error('Error loading low stock products:', error);
    }
  };

  return (
    <div className="card border-warning">
      <div className="card-header bg-warning text-dark">
        <h5><i className="fas fa-exclamation-triangle me-2"></i>Stock Alerts</h5>
        <div className="float-end">
          <small>Threshold: </small>
          <select 
            className="form-select form-select-sm d-inline-block"
            style={{width: 'auto'}}
            value={threshold}
            onChange={(e) => setThreshold(e.target.value)}
          >
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={20}>20</option>
          </select>
        </div>
      </div>
      <div className="card-body">
        {lowStockProducts.length === 0 ? (
          <p className="text-success"><i className="fas fa-check me-2"></i>All products are well stocked!</p>
        ) : (
          <div className="list-group list-group-flush">
            {lowStockProducts.map(product => (
              <div key={product.id} className="list-group-item d-flex justify-content-between align-items-center">
                <div>
                  <strong>{product.name}</strong>
                  <br />
                  <small className="text-muted">{product.description}</small>
                </div>
                <span className={`badge ${product.stockQuantity === 0 ? 'bg-danger' : 'bg-warning text-dark'} rounded-pill`}>
                  {product.stockQuantity} left
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default StockAlert;