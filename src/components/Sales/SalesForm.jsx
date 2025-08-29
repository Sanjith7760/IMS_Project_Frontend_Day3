import React, { useState, useEffect } from 'react';
import { salesService } from '../../services/salesService';
import { productService } from '../../services/productService';

const SalesForm = ({ onClose, onSave }) => {
  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState({
    customer: '',
    contactInfo: '',
    items: [{ productId: '', quantity: 1, price: 0 }]
  });

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const response = await productService.getAllProducts();
      setProducts(response.data);
    } catch (error) {
      console.error('Error loading products:', error);
    }
  };

  const addItem = () => {
    setFormData({
      ...formData,
      items: [...formData.items, { productId: '', quantity: 1, price: 0 }]
    });
  };

  const removeItem = (index) => {
    const newItems = formData.items.filter((_, i) => i !== index);
    setFormData({ ...formData, items: newItems });
  };

  const updateItem = (index, field, value) => {
    const newItems = [...formData.items];
    newItems[index][field] = value;
    
    // Auto-fill price when product is selected
    if (field === 'productId') {
      const selectedProduct = products.find(p => p.id === parseInt(value));
      if (selectedProduct) {
        newItems[index].price = selectedProduct.price;
      }
    }
    
    setFormData({ ...formData, items: newItems });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await salesService.createSale(formData);
      onSave();
    } catch (error) {
      console.error('Error creating sale:', error);
      alert('Error creating sale: ' + error.message);
    }
  };

  const getTotalAmount = () => {
    return formData.items.reduce((total, item) => 
      total + (item.quantity * item.price), 0
    );
  };

  return (
    <div className="card">
      <div className="card-header bg-success text-white">
        <h5><i className="fas fa-cash-register me-2"></i>Create New Sale</h5>
      </div>
      <div className="card-body">
        <form onSubmit={handleSubmit}>
          <div className="row mb-3">
            <div className="col-md-6">
              <label className="form-label">Customer Name</label>
              <input
                type="text"
                className="form-control"
                value={formData.customer}
                onChange={(e) => setFormData({...formData, customer: e.target.value})}
                required
              />
            </div>
            <div className="col-md-6">
              <label className="form-label">Contact Info</label>
              <input
                type="text"
                className="form-control"
                value={formData.contactInfo}
                onChange={(e) => setFormData({...formData, contactInfo: e.target.value})}
              />
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label">Items</label>
            {formData.items.map((item, index) => (
              <div key={index} className="row mb-2 border p-2 rounded">
                <div className="col-md-4">
                  <select
                    className="form-select"
                    value={item.productId}
                    onChange={(e) => updateItem(index, 'productId', e.target.value)}
                    required
                  >
                    <option value="">Select Product</option>
                    {products.map(product => (
                      <option key={product.id} value={product.id}>
                        {product.name} (Stock: {product.stockQuantity})
                      </option>
                    ))}
                  </select>
                </div>
                <div className="col-md-3">
                  <input
                    type="number"
                    className="form-control"
                    placeholder="Quantity"
                    value={item.quantity}
                    onChange={(e) => updateItem(index, 'quantity', parseInt(e.target.value))}
                    min="1"
                    required
                  />
                </div>
                <div className="col-md-3">
                  <input
                    type="number"
                    step="0.01"
                    className="form-control"
                    placeholder="Price"
                    value={item.price}
                    onChange={(e) => updateItem(index, 'price', parseFloat(e.target.value))}
                    required
                  />
                </div>
                <div className="col-md-2">
                  <button
                    type="button"
                    className="btn btn-danger btn-sm"
                    onClick={() => removeItem(index)}
                    disabled={formData.items.length === 1}
                  >
                    <i className="fas fa-trash"></i>
                  </button>
                </div>
              </div>
            ))}
            <button type="button" className="btn btn-secondary btn-sm" onClick={addItem}>
              <i className="fas fa-plus me-2"></i>Add Item
            </button>
          </div>

          <div className="alert alert-info">
            <strong>Total Amount: ${getTotalAmount().toFixed(2)}</strong>
          </div>

          <div className="d-flex justify-content-end">
            <button type="button" className="btn btn-secondary me-2" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-success">
              <i className="fas fa-save me-2"></i>Create Sale
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SalesForm;