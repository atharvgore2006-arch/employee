import React, { createContext, useState } from 'react';

// We start with some ready-to-use sample data to make understanding easier
const initialEmployees = [
  { id: 1, name: 'John Doe', company: 'Tech Solutions', role: 'Admin', skills: ['React', 'JS', 'CSS'], active: true, avatar: 'https://i.pravatar.cc/150?img=11' },
  { id: 2, name: 'Jane Smith', company: 'Innovate Corp', role: 'HR', skills: ['Python', 'Django'], active: true, avatar: 'https://i.pravatar.cc/150?img=5' },
  { id: 3, name: 'Michael Brown', company: 'Web Wizards', role: 'Developer', skills: ['React', 'Node', 'MongoDB'], active: true, avatar: 'https://i.pravatar.cc/150?img=12' },
  { id: 4, name: 'Emily Davis', company: 'Design Hub', role: 'Designer', skills: ['Figma', 'UI/UX', 'CSS'], active: false, avatar: 'https://i.pravatar.cc/150?img=9' },
  { id: 5, name: 'David Wilson', company: 'Tech Solutions', role: 'Developer', skills: ['Java', 'Spring', 'SQL'], active: true, avatar: 'https://i.pravatar.cc/150?img=14' },
  { id: 6, name: 'Sarah Johnson', company: 'Innovate Corp', role: 'HR', skills: ['Recruitment', 'Excel'], active: false, avatar: 'https://i.pravatar.cc/150?img=20' },
];

// 1. We create a "Context" which is like a global storage box for employee data
export const EmployeeContext = createContext();

// 2. We create a "Provider" that wraps around our app, giving all components access to the data
export const EmployeeProvider = ({ children }) => {
  // We keep track of the employees in a list
  const [employees, setEmployees] = useState(initialEmployees);

  // Simple Action: Add a new employee to the list
  const addEmployee = (newEmployee) => {
    const nextId = employees.length > 0 ? Math.max(...employees.map(e => e.id)) + 1 : 1;
    // Assign a random avatar image for fun
    const randomAvatarImg = Math.floor(Math.random() * 70) + 1;
    
    const employeeToAdd = {
      ...newEmployee,
      id: nextId,
      avatar: `https://i.pravatar.cc/150?img=${randomAvatarImg}`
    };
    
    setEmployees([...employees, employeeToAdd]);
  };

  // Simple Action: Remove an employee by their ID
  const deleteEmployee = (employeeIdToDelelte) => {
    // We only keep the employees whose id DOES NOT match the one we want to delete
    setEmployees(employees.filter(employee => employee.id !== employeeIdToDelelte));
  };
  
  // Simple Action: Toggle if an employee is active or inactive
  const toggleActiveStatus = (idToToggle) => {
    setEmployees(
      employees.map(employee => 
        // If we found the specific employee, we flip its active status
        employee.id === idToToggle ? { ...employee, active: !employee.active } : employee
      )
    );
  };
  
  // Simple Action: Update an existing employee's details
  const updateEmployee = (idToUpdate, updatedInfo) => {
    setEmployees(
      employees.map(employee => 
        employee.id === idToUpdate ? { ...employee, ...updatedInfo } : employee
      )
    );
  };

  // We expose the state and our simple actions directly to the rest of the app
  return (
    <EmployeeContext.Provider value={{ employees, addEmployee, deleteEmployee, toggleActiveStatus, updateEmployee }}>
      {children}
    </EmployeeContext.Provider>
  );
};
