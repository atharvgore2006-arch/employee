import React, { useState, useContext, useEffect } from 'react';
import { Save } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { EmployeeContext } from '../context/EmployeeContext';

const EditEmployee = () => {
  const navigate = useNavigate();
  // Grab the ID from the URL like /edit-employee/2
  const { id } = useParams();
  
  // Get our context data
  const { employees, updateEmployee } = useContext(EmployeeContext);

  // Set up state
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    role: '',
    skills: '',
    active: true
  });

  // When the component loads, let's find the correct employee to edit
  useEffect(() => {
    // Find our employee based on the ID in the URL.
    // Remember that URL params are strings, so we convert it to number.
    const employeeToEdit = employees.find(emp => emp.id === Number(id));
    
    if (employeeToEdit) {
      setFormData({
        name: employeeToEdit.name,
        company: employeeToEdit.company,
        role: employeeToEdit.role,
        skills: employeeToEdit.skills.join(', '), // Convert array back to comma string
        active: employeeToEdit.active
      });
    } else {
      // If we can't find them, send the user back to the list
      navigate('/employees');
    }
  }, [id, employees, navigate]);

  // Handle typing like in the Add form
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  // When they click save
  const handleSubmit = (e) => {
    e.preventDefault();
    
    const skillsArray = formData.skills
      .split(',')
      .map(skill => skill.trim())
      .filter(skill => skill !== '');

    const updatedEmployeeData = {
      name: formData.name,
      company: formData.company,
      role: formData.role,
      skills: skillsArray.length > 0 ? skillsArray : ['Newbie'],
      active: formData.active
    };

    // Update the employee in context, passing the URL ID
    updateEmployee(Number(id), updatedEmployeeData);
    
    // Send user back to list to see changes
    navigate('/employees');
  };

  return (
    <div className="card" style={{ maxWidth: '600px', margin: '0 auto' }}>
      <div className="card-header">
        <h2 className="card-title">Edit Employee</h2>
      </div>
      <div style={{ padding: '20px' }}>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input 
              type="text" 
              name="name"
              className="form-control" 
              placeholder="Enter full name" 
              value={formData.name}
              onChange={handleChange}
              required 
            />
          </div>
          
          <div className="form-group">
            <label className="form-label">Company</label>
            <input 
              type="text" 
              name="company"
              className="form-control" 
              placeholder="Enter company name" 
              value={formData.company}
              onChange={handleChange}
              required 
            />
          </div>
          
          <div className="form-group">
            <label className="form-label">Role</label>
            <select 
              className="form-control" 
              name="role"
              value={formData.role}
              onChange={handleChange}
              required
            >
              <option value="">Select Role</option>
              <option value="Admin">Admin</option>
              <option value="HR">HR</option>
              <option value="Developer">Developer</option>
              <option value="Designer">Designer</option>
            </select>
          </div>
          
          <div className="form-group">
            <label className="form-label">Skills (comma separated)</label>
            <input 
              type="text" 
              name="skills"
              className="form-control" 
              placeholder="e.g. React, Node, CSS" 
              value={formData.skills}
              onChange={handleChange}
            />
          </div>
          
          <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <input 
              type="checkbox" 
              id="activeStatus" 
              name="active"
              style={{ width: '18px', height: '18px' }} 
              checked={formData.active}
              onChange={handleChange}
            />
            <label htmlFor="activeStatus" style={{ fontWeight: 500, cursor: 'pointer' }}>
              Active Employee
            </label>
          </div>
          
          <div style={{ marginTop: '30px', display: 'flex', gap: '12px' }}>
            <button type="submit" className="btn-primary">
              <Save size={16} />
              Save Changes
            </button>
            <button 
              type="button" 
              className="btn-primary" 
              style={{ backgroundColor: '#e0e0e0', color: '#333' }} 
              onClick={() => navigate(-1)}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditEmployee;
