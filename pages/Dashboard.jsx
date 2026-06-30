import React, { useContext } from 'react';
import { Users, UserCheck, Building2, Plus, Edit, Trash2, ShieldAlert } from 'lucide-react';
import { Link } from 'react-router-dom';
import { EmployeeContext } from '../context/EmployeeContext';

const Dashboard = () => {
  const { employees, deleteEmployee, toggleActiveStatus } = useContext(EmployeeContext);

  const totalEmployees = employees.length;
  const activeEmployees = employees.filter(emp => emp.active).length;
  const uniqueCompanies = new Set(employees.map(emp => emp.company)).size;

  return (
    <div className="dashboard-grid">
      <div className="main-column">
        <div className="stat-cards-container">
          <div className="stat-card blue">
            <div className="stat-icon">
              <Users size={32} />
            </div>
            <div className="stat-info">
              <span className="stat-title">Total Employees</span>
              <span className="stat-value">{totalEmployees}</span>
            </div>
          </div>
          
          <div className="stat-card green">
            <div className="stat-icon">
              <UserCheck size={32} />
            </div>
            <div className="stat-info">
              <span className="stat-title">Active Employees</span>
              <span className="stat-value">{activeEmployees}</span>
            </div>
          </div>
          
          <div className="stat-card yellow">
            <div className="stat-icon">
              <Building2 size={32} />
            </div>
            <div className="stat-info">
              <span className="stat-title">Companies</span>
              <span className="stat-value">{uniqueCompanies}</span>
            </div>
          </div>
        </div>

        {/* Employee List Table */}
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">Employee List</h2>
            <Link to="/add-employee">
              <button className="btn-primary">
                <Plus size={16} />
                Add Employee
              </button>
            </Link>
          </div>
          <div className="table-responsive">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Company</th>
                  <th>Role</th>
                  <th>Skills</th>
                  <th>Active</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {employees.length === 0 ? (
                  <tr>
                    <td colSpan="6" style={{ textAlign: 'center', padding: '30px' }}>
                      No employees found. Time to add some new faces!
                    </td>
                  </tr>
                ) : (
                  employees.map((emp) => (
                    <tr key={emp.id}>
                      <td>
                        <div className="user-cell">
                          <img src={emp.avatar} alt={emp.name} className="avatar" />
                          <span>{emp.name}</span>
                        </div>
                      </td>
                      <td>{emp.company}</td>
                      <td>
                        <span className={`badge badge-role-${emp.role.toLowerCase()}`}>
                          {emp.role}
                        </span>
                      </td>
                      <td>
                        <div className="skills-container">
                          {emp.skills.map((skill, index) => (
                            <span key={index} className="badge badge-skill">{skill}</span>
                          ))}
                        </div>
                      </td>
                      <td>
                        {/* We made this status checkbox clickable so it actually works! */}
                        <div 
                          className={`status-checkbox ${emp.active ? 'active' : ''}`}
                          onClick={() => toggleActiveStatus(emp.id)}
                          style={{ cursor: 'pointer' }}
                          title="Click to toggle active status"
                        >
                          {emp.active && <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>}
                        </div>
                      </td>
                      <td>
                        <div className="actions-cell">
                          <Link to={`/edit-employee/${emp.id}`}>
                            <button className="btn-icon btn-edit" title="Edit">
                              <Edit size={14} />
                            </button>
                          </Link>
                          {/* We hooked up the delete button so it removes the employee! */}
                          <button 
                            className="btn-icon btn-delete" 
                            title="Delete"
                            onClick={() => {
                              if (window.confirm(`Are you sure you want to let go of ${emp.name}?`)) {
                                deleteEmployee(emp.id);
                              }
                            }}
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Side Column - We keep the 404 block but put it on the side just like the UI requested */}
      <div className="side-column">
        <div className="error-widget">
          <h1 className="error-title">404</h1>
          <h3 className="error-subtitle">Page Not Found</h3>
          <ShieldAlert size={48} className="error-icon" />
          <p className="error-desc">
            Sorry, the page you are looking for doesn't exist.
          </p>
          <Link to="/">
            <button className="btn-danger">Go Home</button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
