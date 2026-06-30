import React, { useState, useContext } from 'react';
import { Save } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { EmployeeContext } from '../context/EmployeeContext';

const AddEmployee = () => {
  const navigate = useNavigate();
  // Get our addEmployee action from the context
  const { addEmployee } = useContext(EmployeeContext);

  // We set up simple local state for our form fields
  // This makes it "humanized" because we easily keep track of what the user is typing
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    role: '',
    skills: '',
    active: true
  });

  // Simple handler to update our form text boxes as they type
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
    
    // We split comma-separated skills into a nice array for formatting
    const skillsArray = formData.skills
      .split(',')
      .map(skill => skill.trim())
      .filter(skill => skill !== ''); // ignore empty skills

    // Create the final new employee object
    const newEmployee = {
      name: formData.name,
      company: formData.company,
      role: formData.role,
      skills: skillsArray.length > 0 ? skillsArray : ['Newbie'], // Give a fallback skill
      active: formData.active
    };

    // Send it to our context!
    addEmployee(newEmployee);
    
    // Send the user back to the list so they see their handiwork immediately
    navigate('/employees');
  };

  return (
    <div className="card" style={{ maxWidth: '600px', margin: '0 auto' }}>
      <div className="card-header">
        <h2 className="card-title">Add New Employee</h2>
      </div>
      <div style={{ padding: '20px' }}>
        {/* We use standard HTML form behavior here */}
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
              Save Employee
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

export default AddEmployee;
