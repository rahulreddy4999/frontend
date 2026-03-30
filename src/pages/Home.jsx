import React from 'react';
import { Link } from 'react-router-dom';
import { specialties } from '../data/mockData';
import { Calendar, UserPlus, FileText } from 'lucide-react';

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section style={{ backgroundColor: 'var(--primary)', color: 'white', padding: '4rem 0', borderRadius: '0 0 var(--radius-lg) var(--radius-lg)', marginBottom: '3rem' }}>
        <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '1.5rem' }}>
          <h1 style={{ fontSize: '3rem', fontWeight: 800, lineHeight: 1.2 }}>Your Health Is Our <br /> Top Priority</h1>
          <p style={{ fontSize: '1.25rem', opacity: 0.9, maxWidth: '600px' }}>Experience state-of-the-art medical care with world-class specialists and advanced technology.</p>
          <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
            <Link to="/doctors" className="btn" style={{ backgroundColor: 'white', color: 'var(--primary)', fontSize: '1.125rem', padding: '0.75rem 2rem' }}>
              Book Appointment
            </Link>
            <Link to="/specialties" className="btn" style={{ border: '2px solid white', color: 'white', fontSize: '1.125rem', padding: '0.75rem 2rem' }}>
              Explore Services
            </Link>
          </div>
        </div>
      </section>

      <div className="container">
        {/* Features Section */}
        <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginBottom: '4rem' }}>
          <div className="card" style={{ padding: '2rem', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
            <div style={{ padding: '1rem', backgroundColor: 'var(--secondary)', borderRadius: 'var(--radius-full)', color: 'var(--primary)' }}>
              <UserPlus size={32} />
            </div>
            <h3>Expert Doctors</h3>
            <p style={{ color: 'var(--text-muted)' }}>Our team includes top specialists from around the globe.</p>
          </div>
          <div className="card" style={{ padding: '2rem', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
            <div style={{ padding: '1rem', backgroundColor: 'var(--secondary)', borderRadius: 'var(--radius-full)', color: 'var(--primary)' }}>
              <Calendar size={32} />
            </div>
            <h3>Easy Appointments</h3>
            <p style={{ color: 'var(--text-muted)' }}>Book appointments easily from anywhere, anytime.</p>
          </div>
          <div className="card" style={{ padding: '2rem', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
            <div style={{ padding: '1rem', backgroundColor: 'var(--secondary)', borderRadius: 'var(--radius-full)', color: 'var(--primary)' }}>
              <FileText size={32} />
            </div>
            <h3>Health Records</h3>
            <p style={{ color: 'var(--text-muted)' }}>View and manage your health information securely.</p>
          </div>
        </section>

        {/* Top Specialties Snippet */}
        <section style={{ marginBottom: '4rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
            <h2>Our Top Specialties</h2>
            <Link to="/specialties" style={{ color: 'var(--primary)', fontWeight: 500 }}>View All</Link>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
            {specialties.slice(0, 4).map(spec => (
              <Link to={`/doctors?specialty=${spec.id}`} key={spec.id} className="card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ fontSize: '2rem' }}>
                  {/* Since I am just prototyping, I will display a generic icon block based on lucide, but a character based fallback works too. */}
                  ⚕️
                </div>
                <div>
                  <h4 style={{ margin: 0 }}>{spec.name}</h4>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', margin: 0 }}>View doctors</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
