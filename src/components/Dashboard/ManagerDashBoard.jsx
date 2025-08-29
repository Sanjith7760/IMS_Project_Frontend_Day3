import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Table, Badge } from 'react-bootstrap';
import DashboardCards from './DashboardCards';
import { inventoryService } from '../../services/inventoryService';
import { purchaseOrderService } from '../../services/purchaseOrderService';
import LoadingSpinner from '../Common/LoadingSpinner';

const ManagerDashboard = () => {
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [lowStockItems, setLowStockItems] = useState([]);
  const [pendingOrders, setPendingOrders] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const [inventoryResult, lowStockResult, ordersResult] = await Promise.all([
        inventoryService.getInventory(),
        inventoryService.getLowStockProducts(),
        purchaseOrderService.getAllPurchaseOrders()
      ]);

      const pendingOrdersList = ordersResult.success ? 
        ordersResult.data.filter(order => order.status === 'PENDING') : [];

      setStats({
        totalProducts: inventoryResult.success ? inventoryResult.data.length : 0,
        lowStockProducts: lowStockResult.success ? lowStockResult.data.length : 0,
        pendingOrders: pendingOrdersList.length,
        totalSales: '0.00'
      });

      if (lowStockResult.success) {
        setLowStockItems(lowStockResult.data.slice(0, 5));
      }

      setPendingOrders(pendingOrdersList.slice(0, 5));
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    }
    setLoading(false);
  };

  if (loading) {
    return <LoadingSpinner message="Loading dashboard..." />;
  }

  return (
    <Container fluid>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="h3 mb-0 fw-bold">Manager Dashboard</h1>
        <small className="text-muted">Monitor inventory and approve orders</small>
      </div>

      <DashboardCards stats={stats} />

      <Row>
        <Col lg={6} className="mb-4">
          <Card className="border-0 shadow-sm">
            <Card.Header className="bg-white border-bottom">
              <h5 className="mb-0 text-danger">Low Stock Alert</h5>
            </Card.Header>
            <Card.Body>
              {lowStockItems.length > 0 ? (
                <Table responsive>
                  <thead>
                    <tr>
                      <th>Product</th>
                      <th>Stock</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {lowStockItems.map((item) => (
                      <tr key={item.id}>
                        <td>{item.name}</td>
                        <td>{item.stockQuantity}</td>
                        <td>
                          <Badge bg="danger">Low Stock</Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              ) : (
                <p className="text-muted text-center">All items are well stocked</p>
              )}
            </Card.Body>
          </Card>
        </Col>

        <Col lg={6} className="mb-4">
          <Card className="border-0 shadow-sm">
            <Card.Header className="bg-white border-bottom">
              <h5 className="mb-0">Pending Purchase Orders</h5>
            </Card.Header>
            <Card.Body>
              {pendingOrders.length > 0 ? (
                pendingOrders.map((order) => (
                  <div key={order.id} className="d-flex justify-content-between align-items-center mb-3">
                    <div>
                      <h6 className="mb-0">PO #{order.id}</h6>
                      <small className="text-muted">
                        {order.supplier?.name || 'Unknown Supplier'}
                      </small>
                    </div>
                    <div className="text-end">
                      <Badge bg="warning">{order.status}</Badge>
                      <div className="text-muted small">${order.totalAmount}</div>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-muted text-center">No pending orders</p>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default ManagerDashboard;