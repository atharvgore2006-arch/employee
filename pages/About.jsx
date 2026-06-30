import React from 'react';
import { Info } from 'lucide-react';

const About = () => {
  return (
    <div className="card" style={{ maxWidth: '800px', margin: '0 auto' }}>
      <div className="card-header">
        <h2 className="card-title" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Info size={20} className="text-primary" />
          About Employee Management System
        </h2>
      </div>
      <div style={{ padding: '24px', lineHeight: '1.6' }}>
        <p style={{ marginBottom: '16px' }}>
          Welcome to the Employee Management System, a comprehensive platform designed to streamline HR operations and manage employee lifecycles effectively.
        </p>
        <p style={{ marginBottom: '16px' }}>
          Our system provides a robust suite of tools that allow HR administrators to:
        </p>
        <ul style={{ listStyleType: 'disc', paddingLeft: '24px', marginBottom: '24px' }}>
          <li style={{ marginBottom: '8px' }}>Track employee records and organizational structure</li>
          <li style={{ marginBottom: '8px' }}>Monitor active headcount across different companies and departments</li>
          <li style={{ marginBottom: '8px' }}>Manage roles, skills, and status assignments</li>
        </ul>
        <div style={{ backgroundColor: '#f5f8fc', padding: '16px', borderRadius: '8px', borderLeft: '4px solid var(--primary-color)' }}>
          <h4 style={{ fontWeight: 600, color: 'var(--primary-color)', marginBottom: '8px' }}>System Info</h4>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Version: 1.0.0<br/>React Version: 19.x</p>
        </div>
      </div>
    </div>
  );
};

export default About;
