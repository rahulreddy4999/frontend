import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { getUserAppointments, getDoctorAppointments } from '../services/storage';
import { Calendar, Clock, User, Activity, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    if (user) {
      if (user.role === 'doctor') {
        setAppointments(getDoctorAppointments(user.id));
      } else {
        setAppointments(getUserAppointments(user.id));
      }
    }
  }, [user]);

  const today = new Date().toISOString().split('T')[0];
  const upcoming = appointments.filter(a => a.date >= today);
  const past = appointments.filter(a => a.date < today);

  const isDoctor = user?.role === 'doctor';

  return (
    <div className="container">
      <div style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ marginBottom: '0.5rem' }}>{isDoctor ? 'Doctor Dashboard' : 'Patient Dashboard'}</h1>
          <p style={{ color: 'var(--text-muted)' }}>Welcome back, {user?.name}</p>
        </div>
        {!isDoctor && (
          <Link to="/doctors" className="btn btn-primary">
            <Calendar size={18} /> Book New Appointment
          </Link>
        )}
      </div>

      <h2 style={{ marginBottom: '1rem', fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <Activity size={24} color="var(--primary)"/> Upcoming Appointments
      </h2>
      
      {upcoming.length === 0 ? (
        <div className="card" style={{ padding: '3rem', textAlign: 'center', marginBottom: '3rem' }}>
          <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>You have no upcoming appointments.</p>
          {!isDoctor && <Link to="/doctors" className="btn btn-secondary">Find a Doctor</Link>}
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
          {upcoming.map(apt => (
            <div key={apt.id} className="card" style={{ padding: '1.5rem', borderLeft: '4px solid var(--primary)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary)', fontWeight: 600 }}>
                  <Calendar size={18} /> {new Date(apt.date).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'short', day: 'numeric' })}
                </div>
                <div style={{ padding: '0.25rem 0.75rem', backgroundColor: 'var(--secondary)', color: 'var(--primary)', borderRadius: 'var(--radius-full)', fontSize: '0.875rem', fontWeight: 500 }}>
                  {apt.time}
                </div>
              </div>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', backgroundColor: 'var(--background)', borderRadius: 'var(--radius-md)' }}>
                <div style={{ padding: '0.5rem', backgroundColor: 'white', borderRadius: 'var(--radius-full)' }}>
                  {isDoctor ? <Users size={20} color="var(--primary)" /> : <User size={20} color="var(--primary)" />}
                </div>
                <div style={{ flex: 1 }}>
                  <h4 style={{ margin: 0 }}>{isDoctor ? `Patient Details` : apt.doctorName}</h4>
                  <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--text-main)', marginTop: '0.25rem' }}>
                    {isDoctor ? (apt.reason || 'No additional notes provided.') : apt.specialtyName}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {past.length > 0 && (
        <>
          <h2 style={{ marginBottom: '1rem', fontSize: '1.5rem', color: 'var(--text-muted)' }}>Past Appointments</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '1.5rem', opacity: 0.7 }}>
            {past.map(apt => (
              <div key={apt.id} className="card" style={{ padding: '1.5rem', backgroundColor: 'var(--background)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                    <Calendar size={18} /> {new Date(apt.date).toLocaleDateString()}
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: 'var(--text-main)' }}>
                  {isDoctor ? <Users size={16} /> : <User size={16} />} {isDoctor ? 'Past Patient' : apt.doctorName}
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
