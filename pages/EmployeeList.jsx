import React, { useContext } from 'react';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { EmployeeContext } from '../context/EmployeeContext';

const EmployeeList = () => {
  // Grab our employees and actions from Context
  const { employees, deleteEmployee, toggleActiveStatus } = useContext(EmployeeContext);

  return (
    <div className="main-column" style={{ width: '100%' }}>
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
                    No employees left. Click "Add Employee" to bring someone on board!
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
  );
};

export default EmployeeList;
