import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getSpecialties } from '../services/storage';
import { Activity } from 'lucide-react';

export default function Register() {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', phone: '', role: 'patient', specialtyId: 'general' });
  const [error, setError] = useState('');
  const [specialties, setSpecialties] = useState([]);
  const { register } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    setSpecialties(getSpecialties());
  }, []);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const result = await register(formData);
    if (result.success) {
      navigate('/dashboard');
    } else {
      setError(result.error);
    }
  };

  return (
    <div className="container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh', padding: '2rem 0' }}>
      <div className="card" style={{ width: '100%', maxWidth: '400px', padding: '2rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '2rem' }}>
          <Activity size={40} color="var(--primary)" />
          <h2 style={{ marginTop: '1rem' }}>Create Account</h2>
          <p style={{ color: 'var(--text-muted)' }}>Join us as a Patient or Doctor</p>
        </div>
        
        {error && <div style={{ backgroundColor: 'var(--danger)', color: 'white', padding: '0.75rem', borderRadius: 'var(--radius-md)', marginBottom: '1rem', textAlign: 'center' }}>{error}</div>}
        
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="input-group">
            <label className="label">I am a</label>
            <select name="role" className="input" value={formData.role} onChange={handleChange}>
              <option value="patient">Patient</option>
              <option value="doctor">Doctor</option>
            </select>
          </div>
          <div className="input-group">
            <label className="label">Full Name</label>
            <input type="text" name="name" required className="input" value={formData.name} onChange={handleChange} placeholder={formData.role === 'doctor' ? "Smith" : "John Doe"} />
          </div>
          {formData.role === 'doctor' && (
            <div className="input-group">
              <label className="label">My Specialty</label>
              <select name="specialtyId" className="input" value={formData.specialtyId} onChange={handleChange}>
                {specialties.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
            </div>
          )}
          <div className="input-group">
            <label className="label">Email</label>
            <input type="email" name="email" required className="input" value={formData.email} onChange={handleChange} placeholder="your@email.com" />
          </div>
          <div className="input-group">
            <label className="label">Phone (Optional)</label>
            <input type="tel" name="phone" className="input" value={formData.phone} onChange={handleChange} placeholder="+1 234 567 890" />
          </div>
          <div className="input-group">
            <label className="label">Password</label>
            <input type="password" name="password" required className="input" value={formData.password} onChange={handleChange} placeholder="••••••••" minLength={6} />
          </div>
          <button type="submit" className="btn btn-primary" style={{ marginTop: '0.5rem', width: '100%' }}>Register</button>
        </form>
        
        <div style={{ marginTop: '1.5rem', textAlign: 'center', fontSize: '0.875rem' }}>
          Already have an account? <Link to="/login" style={{ color: 'var(--primary)', fontWeight: '500' }}>Login here</Link>
        </div>
      </div>
    </div>
  );
}
