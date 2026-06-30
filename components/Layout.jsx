import React, { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { Briefcase, Home, Users, ChevronDown, ChevronRight, Info, LayoutDashboard } from 'lucide-react';

const Layout = () => {
  const [isEmployeesOpen, setIsEmployeesOpen] = useState(true);

  return (
    <div className="app-container">
      {/* Top Navbar */}
      <header className="navbar">
        <div className="navbar-brand">
          <Briefcase size={24} />
          <span>EMPLOYEE MANAGEMENT SYSTEM</span>
        </div>
        <nav className="navbar-links">
          <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            Home
          </NavLink>
          <div className="nav-link" style={{ cursor: 'pointer' }}>
            Employees <ChevronDown size={16} />
          </div>
          <NavLink to="/about" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            About
          </NavLink>
        </nav>
      </header>

      {/* Content Wrapper */}
      <div className="content-wrapper">
        {/* Left Sidebar */}
        <aside className="sidebar">
          <div className="sidebar-section">
            <div className="sidebar-title">Main</div>
            <nav className="sidebar-menu">
              <NavLink to="/" end className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
                <div className="sidebar-item-content">
                  <Home size={20} />
                  <span>Dashboard</span>
                </div>
              </NavLink>

              <div 
                className="sidebar-item" 
                onClick={() => setIsEmployeesOpen(!isEmployeesOpen)}
                style={{ cursor: 'pointer' }}
              >
                <div className="sidebar-item-content">
                  <Users size={20} />
                  <span>Employees</span>
                </div>
                {isEmployeesOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
              </div>

              {isEmployeesOpen && (
                <div className="sidebar-sub-menu">
                  <NavLink to="/employees" className={({ isActive }) => `sidebar-sub-item ${isActive ? 'active' : ''}`}>
                    Employee List
                  </NavLink>
                  <NavLink to="/add-employee" className={({ isActive }) => `sidebar-sub-item ${isActive ? 'active' : ''}`}>
                    Add Employee
                  </NavLink>
                </div>
              )}

              <NavLink to="/about" className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
                <div className="sidebar-item-content">
                  <Info size={20} />
                  <span>About</span>
                </div>
              </NavLink>
            </nav>
          </div>
        </aside>

        {/* Main Content */}
        <main className="main-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
