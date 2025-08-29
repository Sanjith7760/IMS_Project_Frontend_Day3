import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import DashboardCards from './DashboardCards';
import { productService } from '../../services/productService';
import { salesService } from '../../services/salesService';
import { purchaseOrderService } from '../../services/purchaseOrderService';
import LoadingSpinner from '../Common/LoadingSpinner';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const AdminDashboard = () => {
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [recentSales, setRecentSales] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const [productsResult, salesResult, ordersResult, lowStockResult] = await Promise.all([
        productService.getAllProducts(),
        salesService.getAllSales(),
        purchaseOrderService.getAllPurchaseOrders(),
        productService.getLowStockProducts()
      ]);

      const totalSales = salesResult.success ? 
        salesResult.data.reduce((sum, sale) => sum + sale.totalAmount, 0) : 0;

      const pendingOrders = ordersResult.success ? 
        ordersResult.data.filter(order => order.status === 'PENDING').length : 0;

      setStats({
        totalProducts: productsResult.success ? productsResult.data.length : 0,
        lowStockProducts: lowStockResult.success ? lowStockResult.data.length : 0,
        totalSales: totalSales.toFixed(2),
        pendingOrders
      });

      if (salesResult.success) {
        setRecentSales(salesResult.data.slice(0, 5));
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    }
    setLoading(false);
  };

  if (loading) {
    return <LoadingSpinner message="Loading dashboard..." />;
  }

  // Sample chart data
  const chartData = [
    { name: 'Jan', sales: 4000, orders: 24 },
    { name: 'Feb', sales: 3000, orders: 13 },
    { name: 'Mar', sales: 2000, orders: 98 },
    { name: 'Apr', sales: 2780, orders: 39 },
    { name: 'May', sales: 1890, orders: 48 },
    { name: 'Jun', sales: 2390, orders: 38 }
  ];

  return (
    <Container fluid>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="h3 mb-0 fw-bold">Admin Dashboard</h1>
        <small className="text-muted">Welcome back! Here's what's happening.</small>
      </div>

      <DashboardCards stats={stats} />

      <Row>
        <Col lg={8} className="mb-4">
          <Card className="border-0 shadow-sm">
            <Card.Header className="bg-white border-bottom">
              <h5 className="mb-0">Sales & Orders Overview</h5>
            </Card.Header>
            <Card.Body>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="sales" stroke="#2563eb" strokeWidth={3} />
                  <Line type="monotone" dataKey="orders" stroke="#10b981" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={4} className="mb-4">
          <Card className="border-0 shadow-sm">
            <Card.Header className="bg-white border-bottom">
              <h5 className="mb-0">Recent Sales</h5>
            </Card.Header>
            <Card.Body>
              {recentSales.length > 0 ? (
                recentSales.map((sale) => (
                  <div key={sale.id} className="d-flex justify-content-between align-items-center mb-3">
                    <div>
                      <h6 className="mb-0">{sale.customerName || 'Anonymous'}</h6>
                      <small className="text-muted">
                        {new Date(sale.saleDate).toLocaleDateString()}
                      </small>
                    </div>
                    <span className="fw-bold text-success">${sale.totalAmount}</span>
                  </div>
                ))
              ) : (
                <p className="text-muted text-center">No recent sales</p>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default AdminDashboard;