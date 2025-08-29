import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Table, Button, Badge, Form, InputGroup } from 'react-bootstrap';
import { FaPlus, FaEdit, FaTrash, FaSearch, FaBoxes } from 'react-icons/fa';
import { productService } from '../../services/productService';
import ProductForm from './ProductForm';
import LoadingSpinner from '../Common/LoadingSpinner';
import CustomModal from '../Common/Modal';

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [productToDelete, setProductToDelete] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    const result = await productService.getAllProducts();
    if (result.success) {
      setProducts(result.data);
    }
    setLoading(false);
  };

  const handleAddProduct = () => {
    setEditingProduct(null);
    setShowModal(true);
  };

  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setShowModal(true);
  };

  const handleDeleteClick = (product) => {
    setProductToDelete(product);
    setShowDeleteModal(true);
  };

  const handleDeleteProduct = async () => {
    if (productToDelete) {
      const result = await productService.deleteProduct(productToDelete.id);
      if (result.success) {
        fetchProducts();
        setShowDeleteModal(false);
        setProductToDelete(null);
      }
    }
  };

  const handleFormSubmit = async (formData) => {
    let result;
    if (editingProduct) {
      result = await productService.updateProduct(editingProduct.id, formData);
    } else {
      result = await productService.createProduct(formData);
    }

    if (result.success) {
      fetchProducts();
      setShowModal(false);
      setEditingProduct(null);
    }
    return result;
  };

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.description?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStockBadge = (stock) => {
    if (stock === 0) return <Badge bg="danger">Out of Stock</Badge>;
    if (stock <= 10) return <Badge bg="warning">Low Stock</Badge>;
    return <Badge bg="success">In Stock</Badge>;
  };

  if (loading) {
    return <LoadingSpinner message="Loading products..." />;
  }

  return (
    <Container fluid>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="h3 mb-0 fw-bold d-flex align-items-center">
            <FaBoxes className="me-2 text-primary" />
            Products Management
          </h1>
          <p className="text-muted mb-0">Manage your product inventory</p>
        </div>
        <Button variant="primary" onClick={handleAddProduct}>
          <FaPlus className="me-2" />
          Add Product
        </Button>
      </div>

      <Card className="border-0 shadow-sm">
        <Card.Header className="bg-white border-bottom">
          <Row className="align-items-center">
            <Col md={6}>
              <h5 className="mb-0">All Products ({filteredProducts.length})</h5>
            </Col>
            <Col md={6}>
              <InputGroup>
                <InputGroup.Text>
                  <FaSearch />
                </InputGroup.Text>
                <Form.Control
                  type="text"
                  placeholder="Search products..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </InputGroup>
            </Col>
          </Row>
        </Card.Header>
        <Card.Body className="p-0">
          <Table responsive hover className="mb-0">
            <thead className="bg-light">
              <tr>
                <th>Product Name</th>
                <th>Description</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((product) => (
                <tr key={product.id}>
                  <td>
                    <div className="fw-bold">{product.name}</div>
                    <small className="text-muted">ID: {product.id}</small>
                  </td>
                  <td>{product.description || 'No description'}</td>
                  <td className="fw-bold text-success">${product.price}</td>
                  <td>{product.stockQuantity}</td>
                  <td>{getStockBadge(product.stockQuantity)}</td>
                  <td>
                    <div className="d-flex gap-2">
                      <Button
                        size="sm"
                        variant="outline-primary"
                        onClick={() => handleEditProduct(product)}
                      >
                        <FaEdit />
                      </Button>
                      <Button
                        size="sm"
                        variant="outline-danger"
                        onClick={() => handleDeleteClick(product)}
                      >
                        <FaTrash />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
          {filteredProducts.length === 0 && (
            <div className="text-center py-5">
              <FaBoxes size={48} className="text-muted mb-3" />
              <p className="text-muted">No products found</p>
            </div>
          )}
        </Card.Body>
      </Card>

      <CustomModal
        show={showModal}
        onHide={() => setShowModal(false)}
        title={editingProduct ? 'Edit Product' : 'Add New Product'}
        size="lg"
        showFooter={false}
      >
        <ProductForm
          product={editingProduct}
          onSubmit={handleFormSubmit}
          onCancel={() => setShowModal(false)}
        />
      </CustomModal>

      <CustomModal
        show={showDeleteModal}
        onHide={() => setShowDeleteModal(false)}
        title="Confirm Delete"
        onSave={handleDeleteProduct}
        onCancel={() => setShowDeleteModal(false)}
        saveText="Delete"
        cancelText="Cancel"
      >
        <p>Are you sure you want to delete <strong>{productToDelete?.name}</strong>?</p>
        <p className="text-muted">This action cannot be undone.</p>
      </CustomModal>
    </Container>
  );
};

export default ProductList;