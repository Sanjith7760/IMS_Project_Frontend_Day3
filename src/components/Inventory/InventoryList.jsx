import React, { useState, useEffect } from 'react';
import { inventoryService } from '../../services/inventoryService';
import LoadingSpinner from '../Common/LoadingSpinner';

const InventoryList = () => {
  const [inventory, setInventory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updateQuantity, setUpdateQuantity] = useState({});

  useEffect(() => {
    loadInventory();
  }, []);

  const loadInventory = async () => {
    try {
      const response = await inventoryService.getAllInventory();
      setInventory(response.data);
    } catch (error) {
      console.error('Error loading inventory:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStock = async (productId) => {
    try {
      const quantity = updateQuantity[productId];
      await inventoryService.updateStock(productId, quantity);
      loadInventory();
      setUpdateQuantity({ ...updateQuantity, [productId]: '' });
    } catch (error) {
      console.error('Error updating stock:', error);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="container-fluid">
      <div className="row">
        <div className="col-12">
          <div className="card shadow">
            <div className="card-header bg-primary text-white">
              <h4><i className="fas fa-boxes me-2"></i>Inventory Management</h4>
            </div>
            <div className="card-body">
              <div className="table-responsive">
                <table className="table table-hover">
                  <thead className="table-dark">
                    <tr>
                      <th>Product Name</th>
                      <th>Description</th>
                      <th>Price</th>
                      <th>Stock Quantity</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {inventory.map(product => (
                      <tr key={product.id}>
                        <td><strong>{product.name}</strong></td>
                        <td>{product.description}</td>
                        <td>${product.price.toFixed(2)}</td>
                        <td>
                          <span className={`badge ${product.stockQuantity < 10 ? 'bg-danger' : 'bg-success'}`}>
                            {product.stockQuantity}
                          </span>
                        </td>
                        <td>
                          {product.stockQuantity === 0 ? (
                            <span className="badge bg-danger">Out of Stock</span>
                          ) : product.stockQuantity < 10 ? (
                            <span className="badge bg-warning">Low Stock</span>
                          ) : (
                            <span className="badge bg-success">In Stock</span>
                          )}
                        </td>
                        <td>
                          <div className="input-group input-group-sm" style={{width: '150px'}}>
                            <input
                              type="number"
                              className="form-control"
                              placeholder="New qty"
                              value={updateQuantity[product.id] || ''}
                              onChange={(e) => setUpdateQuantity({
                                ...updateQuantity,
                                [product.id]: e.target.value
                              })}
                            />
                            <button
                              className="btn btn-outline-primary"
                              onClick={() => handleUpdateStock(product.id)}
                            >
                              Update
                            </button>
                          </div>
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

export default InventoryList;