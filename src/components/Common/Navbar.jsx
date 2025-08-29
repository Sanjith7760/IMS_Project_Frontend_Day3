import React from 'react';
import { Navbar as BootstrapNavbar, Nav, Dropdown } from 'react-bootstrap';
import { FaUser, FaSignOutAlt, FaBell } from 'react-icons/fa';

const Navbar = ({ user, onLogout }) => {
  return (
    <BootstrapNavbar bg="white" expand="lg" className="border-bottom px-4 py-3">
      <BootstrapNavbar.Brand className="fw-bold text-primary">
        Inventory Management System
      </BootstrapNavbar.Brand>
      
      <BootstrapNavbar.Collapse id="basic-navbar-nav" className="justify-content-end">
        <Nav>
          <Nav.Link className="position-relative me-3">
            <FaBell size={20} />
            <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" 
                  style={{fontSize: '10px'}}>
              3
            </span>
          </Nav.Link>
          
          <Dropdown align="end">
            <Dropdown.Toggle variant="outline-light" className="d-flex align-items-center text-dark border-0">
              <FaUser className="me-2" />
              {user.username}
            </Dropdown.Toggle>
            
            <Dropdown.Menu>
              <Dropdown.Item className="d-flex align-items-center">
                <FaUser className="me-2" />
                Profile
              </Dropdown.Item>
              <Dropdown.Divider />
              <Dropdown.Item onClick={onLogout} className="d-flex align-items-center text-danger">
                <FaSignOutAlt className="me-2" />
                Logout
              </Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>
        </Nav>
      </BootstrapNavbar.Collapse>
    </BootstrapNavbar>
  );
};

export default Navbar;