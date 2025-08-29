import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import DashboardCards from './DashboardCards';
import { salesService } from '../../services/salesService';
import LoadingSpinner from '../Common/LoadingSpinner';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

const SalesDashboard = () => {
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [recentSales, setRecentSales] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const salesResult = await salesService.getAllSales();

      if (salesResult.success) {
        const totalSales = salesResult.data.reduce((sum, sale) => sum + sale.totalAmount, 0);
        setStats({
          totalProducts: 0,
          lowStockProducts: 0,
          totalSales: totalSales.toFixed(2),
          pendingOrders: 0
        });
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

  // Sample data for pie chart
  const salesData = [
    { name: 'Today', value: 400 },
    { name: 'This Week', value: 300 },
    { name: 'This Month', value: 300 }
  ];

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28'];

  return (
    <Container fluid>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="h3 mb-0 fw-bold">Sales Dashboard</h1>
        <Button as={Link} to="/sales" variant="primary">
          Create New Sale
        </Button>
      </div>

      <DashboardCards stats={stats} />

      <Row>
        <Col lg={6} className="mb-4">
          <Card className="border-0 shadow-sm">
            <Card.Header className="bg-white border-bottom">
              <h5 className="mb-0">Sales Distribution</h5>
            </Card.Header>
            <Card.Body>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={salesData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  >
                    {salesData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={6} className="mb-4">
          <Card className="border-0 shadow-sm">
            <Card.Header className="bg-white border-bottom">
              <h5 className="mb-0">Recent Sales</h5>
            </Card.Header>
            <Card.Body>
              {recentSales.length > 0 ? (
                recentSales.map((sale) => (
                  <div key={sale.id} className="d-flex justify-content-between align-items-center mb-3">
                    <div>
                      <h6 className="mb-0">{sale.customerName || 'Walk-in Customer'}</h6>
                      <small className="text-muted">
                        {new Date(sale.saleDate).toLocaleDateString()}
                      </small>
                    </div>
                    <div className="text-end">
                      <span className="fw-bold text-success">${sale.totalAmount}</span>
                      <div className="text-muted small">{sale.items?.length || 0} items</div>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-muted text-center">No sales recorded yet</p>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default SalesDashboard;