import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getDoctorById, bookAppointment, getSpecialties } from '../services/storage';
import { useAuth } from '../context/AuthContext';
import { Calendar, Clock, User, CheckCircle } from 'lucide-react';

export default function Booking() {
  const { doctorId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [doctor, setDoctor] = useState(null);
  const [specialty, setSpecialty] = useState(null);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [reason, setReason] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (doctorId) {
      const doc = getDoctorById(doctorId);
      if (doc) {
        setDoctor(doc);
        const spec = getSpecialties().find(s => s.id === doc.specialtyId);
        setSpecialty(spec);
      }
    }
  }, [doctorId]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!doctor || !date || !time) return;

    bookAppointment({
      userId: user.id,
      doctorId: doctor.id,
      doctorName: doctor.name,
      specialtyName: specialty?.name || 'General',
      date,
      time,
      reason
    });
    
    setSuccess(true);
    setTimeout(() => {
      navigate('/dashboard');
    }, 2000);
  };

  if (!doctor) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '4rem' }}>
        <h2>Doctor not found</h2>
        <button onClick={() => navigate('/doctors')} className="btn btn-primary" style={{ marginTop: '1rem' }}>
          Back to Doctors
        </button>
      </div>
    );
  }

  if (success) {
    return (
      <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '4rem', gap: '1rem' }}>
        <CheckCircle size={64} color="var(--success)" />
        <h2>Appointment Confirmed!</h2>
        <p style={{ color: 'var(--text-muted)' }}>Redirecting to your dashboard...</p>
      </div>
    );
  }

  // Get tomorrow's date for min date attribute
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split('T')[0];

  return (
    <div className="container" style={{ maxWidth: '800px' }}>
      <h1 style={{ marginBottom: '2rem' }}>Book Appointment</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) 2fr', gap: '2rem' }}>
        {/* Doctor Info Summary */}
        <div className="card" style={{ padding: '1.5rem', height: 'fit-content' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
            <div style={{ padding: '1rem', backgroundColor: 'var(--secondary)', borderRadius: 'var(--radius-full)', color: 'var(--primary)' }}>
              <User size={24} />
            </div>
            <div>
              <h3 style={{ margin: 0 }}>{doctor.name}</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', margin: 0 }}>{specialty?.name || 'General'}</p>
            </div>
          </div>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>{doctor.about}</p>
        </div>

        {/* Booking Form */}
        <div className="card" style={{ padding: '2rem' }}>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            
            <div className="input-group">
              <label className="label" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Calendar size={18} /> Select Date
              </label>
              <input 
                type="date" 
                required 
                className="input" 
                min={minDate}
                value={date} 
                onChange={(e) => setDate(e.target.value)} 
              />
            </div>

            <div className="input-group">
              <label className="label" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Clock size={18} /> Select Time
              </label>
              <select 
                required 
                className="input" 
                value={time} 
                onChange={(e) => setTime(e.target.value)}
              >
                <option value="">Choose a time slot...</option>
                <option value="09:00">09:00 AM</option>
                <option value="10:00">10:00 AM</option>
                <option value="11:30">11:30 AM</option>
                <option value="14:00">02:00 PM</option>
                <option value="15:30">03:30 PM</option>
                <option value="16:45">04:45 PM</option>
              </select>
            </div>

            <div className="input-group">
              <label className="label">Reason for visit (Optional)</label>
              <textarea 
                className="input" 
                rows="3" 
                placeholder="Briefly describe your symptoms or reason for appointment..."
                value={reason} 
                onChange={(e) => setReason(e.target.value)} 
              />
            </div>

            <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem', padding: '1rem', fontSize: '1.125rem' }}>
              Confirm Booking
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
