import React from 'react';
import { Nav } from 'react-bootstrap';
import { LinkContainer } from 'react-router-bootstrap';
import { 
  FaTachometerAlt, 
  FaBoxes, 
  FaTruck, 
  FaWarehouse, 
  FaShoppingCart, 
  FaFileInvoice, 
  FaChartBar, 
  FaUsers 
} from 'react-icons/fa';

const Sidebar = ({ user }) => {
  const menuItems = {
    ADMIN: [
      { path: '/dashboard', icon: FaTachometerAlt, label: 'Dashboard' },
      { path: '/products', icon: FaBoxes, label: 'Products' },
      { path: '/suppliers', icon: FaTruck, label: 'Suppliers' },
      { path: '/inventory', icon: FaWarehouse, label: 'Inventory' },
      { path: '/purchase-orders', icon: FaShoppingCart, label: 'Purchase Orders' },
      { path: '/sales', icon: FaFileInvoice, label: 'Sales' },
      { path: '/reports', icon: FaChartBar, label: 'Reports' },
      { path: '/users', icon: FaUsers, label: 'Users' }
    ],
    MANAGER: [
      { path: '/dashboard', icon: FaTachometerAlt, label: 'Dashboard' },
      { path: '/inventory', icon: FaWarehouse, label: 'Inventory' },
      { path: '/purchase-orders', icon: FaShoppingCart, label: 'Purchase Orders' },
      { path: '/sales', icon: FaFileInvoice, label: 'Sales' },
      { path: '/reports', icon: FaChartBar, label: 'Reports' }
    ],
    SALES: [
      { path: '/dashboard', icon: FaTachometerAlt, label: 'Dashboard' },
      { path: '/sales', icon: FaFileInvoice, label: 'Sales' },
      { path: '/reports', icon: FaChartBar, label: 'Reports' }
    ]
  };

  const currentMenuItems = menuItems[user.role] || [];

  return (
    <div className="sidebar text-white p-3" style={{ width: '250px' }}>
      <div className="mb-4">
        <h5 className="text-white-50">IMS</h5>
        <small className="text-white-50">{user.role}</small>
      </div>
      
      <Nav className="flex-column">
        {currentMenuItems.map((item, index) => {
          const IconComponent = item.icon;
          return (
            <LinkContainer key={index} to={item.path}>
              <Nav.Link className="text-white d-flex align-items-center py-3 sidebar-link">
                <IconComponent className="me-3" size={18} />
                {item.label}
              </Nav.Link>
            </LinkContainer>
          );
        })}
      </Nav>
    </div>
  );
};

export default Sidebar;