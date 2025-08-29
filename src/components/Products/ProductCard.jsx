import React from 'react';
import { Card, Badge, Button } from 'react-bootstrap';
import { FaEdit, FaTrash } from 'react-icons/fa';

const ProductCard = ({ product, onEdit, onDelete }) => {
  const getStockBadge = (stock) => {
    if (stock === 0) return <Badge bg="danger">Out of Stock</Badge>;
    if (stock <= 10) return <Badge bg="warning">Low Stock</Badge>;
    return <Badge bg="success">In Stock</Badge>;
  };

  return (
    <Card className="h-100 border-0 shadow-sm">
      <Card.Body>
        <div className="d-flex justify-content-between align-items-start mb-3">
          <h5 className="card-title mb-0">{product.name}</h5>
          {getStockBadge(product.stockQuantity)}
        </div>
        
        <p className="text-muted small mb-3">
          {product.description || 'No description available'}
        </p>
        
        <div className="mb-3">
          <div className="d-flex justify-content-between">
            <span>Price:</span>
            <strong className="text-success">${product.price}</strong>
          </div>
          <div className="d-flex justify-content-between">
            <span>Stock:</span>
            <strong>{product.stockQuantity}</strong>
          </div>
          {product.supplier && (
            <div className="d-flex justify-content-between">
              <span>Supplier:</span>
              <small>{product.supplier.name}</small>
            </div>
          )}
        </div>
        
        <div className="d-flex gap-2">
          <Button
            size="sm"
            variant="outline-primary"
            onClick={() => onEdit(product)}
            className="flex-grow-1"
          >
            <FaEdit className="me-1" />
            Edit
          </Button>
          <Button
            size="sm"
            variant="outline-danger"
            onClick={() => onDelete(product)}
            className="flex-grow-1"
          >
            <FaTrash className="me-1" />
            Delete
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
};

export default ProductCard;