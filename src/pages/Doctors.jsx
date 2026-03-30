import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { getDoctors, getSpecialties } from '../services/storage';
import { Star, Award } from 'lucide-react';

export default function Doctors() {
  const [searchParams] = useSearchParams();
  const specialtyFilter = searchParams.get('specialty');
  
  const [doctorsList, setDoctorsList] = useState([]);
  const [specialtiesList, setSpecialtiesList] = useState([]);
  const [selectedSpecialty, setSelectedSpecialty] = useState(specialtyFilter || '');

  useEffect(() => {
    setSpecialtiesList(getSpecialties());
    setDoctorsList(getDoctors(selectedSpecialty));
  }, [selectedSpecialty]);

  return (
    <div className="container">
      <div style={{ marginBottom: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <div>
          <h1 style={{ marginBottom: '0.5rem' }}>Our Healthcare Professionals</h1>
          <p style={{ color: 'var(--text-muted)' }}>Book an appointment with our experienced doctors.</p>
        </div>
        
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <label style={{ fontWeight: 500 }}>Filter by Specialty:</label>
          <select 
            className="input" 
            style={{ minWidth: '200px' }}
            value={selectedSpecialty} 
            onChange={(e) => setSelectedSpecialty(e.target.value)}
          >
            <option value="">All Specialties</option>
            {specialtiesList.map(s => (
              <option key={s.id} value={s.id}>{s.name}</option>
            ))}
          </select>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '2rem' }}>
        {doctorsList.length === 0 ? (
          <div style={{ gridColumn: '1 / -1', padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
            No doctors found for this specialty.
          </div>
        ) : (
          doctorsList.map(doc => {
            const docSpecialty = specialtiesList.find(s => s.id === doc.specialtyId);
            return (
              <div key={doc.id} className="card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <h3 style={{ fontSize: '1.25rem', margin: 0, color: 'var(--primary)' }}>{doc.name}</h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', fontWeight: 500 }}>{docSpecialty?.name || 'General'}</p>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', backgroundColor: 'var(--secondary)', padding: '0.25rem 0.5rem', borderRadius: 'var(--radius-full)', fontSize: '0.875rem', fontWeight: 600, color: 'var(--primary)' }}>
                    <Star size={14} fill="currentColor" /> {doc.rating}
                  </div>
                </div>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                  <Award size={16} /> {doc.experience} experience
                </div>
                
                <p style={{ fontSize: '0.875rem', flex: 1, marginTop: '0.5rem' }}>{doc.about}</p>
                
                <Link to={`/book/${doc.id}`} className="btn btn-primary" style={{ width: '100%', marginTop: 'auto' }}>
                  Book Appointment
                </Link>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
