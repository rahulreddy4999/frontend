import React from 'react';
import { Link } from 'react-router-dom';
import { specialties } from '../data/mockData';

export default function Specialties() {
  return (
    <div className="container">
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ marginBottom: '0.5rem' }}>Medical Specialties</h1>
        <p style={{ color: 'var(--text-muted)' }}>Browse our comprehensive range of medical services and specialized care.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
        {specialties.map(spec => (
          <div key={spec.id} className="card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
              <div style={{ padding: '1rem', backgroundColor: 'var(--secondary)', borderRadius: 'var(--radius-lg)', color: 'var(--primary)', fontSize: '2rem' }}>
                ⚕️
              </div>
              <h2 style={{ fontSize: '1.5rem', margin: 0 }}>{spec.name}</h2>
            </div>
            <p style={{ color: 'var(--text-muted)', flex: 1 }}>{spec.description}</p>
            <Link to={`/doctors?specialty=${spec.id}`} className="btn btn-secondary" style={{ width: '100%', marginTop: '1rem' }}>
              View Specialists
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
