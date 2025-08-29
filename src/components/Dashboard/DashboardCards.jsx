import React from 'react';
import { Card, Row, Col } from 'react-bootstrap';
import { FaBoxes, FaExclamationTriangle, FaDollarSign, FaShoppingCart } from 'react-icons/fa';

const DashboardCards = ({ stats }) => {
  const cards = [
    {
      title: 'Total Products',
      value: stats?.totalProducts || 0,
      icon: FaBoxes,
      color: 'primary',
      bg: 'bg-primary'
    },
    {
      title: 'Low Stock Items',
      value: stats?.lowStockProducts || 0,
      icon: FaExclamationTriangle,
      color: 'warning',
      bg: 'bg-warning'
    },
    {
      title: 'Total Sales',
      value: `${stats?.totalSales || 0}`,
      icon: FaDollarSign,
      color: 'success',
      bg: 'bg-success'
    },
    {
      title: 'Pending Orders',
      value: stats?.pendingOrders || 0,
      icon: FaShoppingCart,
      color: 'info',
      bg: 'bg-info'
    }
  ];

  return (
    <Row className="mb-4">
      {cards.map((card, index) => {
        const IconComponent = card.icon;
        return (
          <Col key={index} xl={3} md={6} className="mb-4">
            <Card className="border-0 shadow-sm h-100 fade-in">
              <Card.Body className="d-flex align-items-center">
                <div className={`rounded-circle p-3 me-3 ${card.bg}`} 
                     style={{width: '60px', height: '60px'}}>
                  <IconComponent className="text-white" size={24} />
                </div>
                <div>
                  <h6 className="text-muted mb-1">{card.title}</h6>
                  <h3 className="mb-0 fw-bold">{card.value}</h3>
                </div>
              </Card.Body>
            </Card>
          </Col>
        );
      })}
    </Row>
  );
};

export default DashboardCards;