import { doctors, specialties } from '../data/mockData';

// Storage Keys
const USERS_KEY = 'hms_users';
const CURRENT_USER_KEY = 'hms_current_user';
const APPOINTMENTS_KEY = 'hms_appointments';

// Initialize storage if empty
export const initStorage = () => {
  if (!localStorage.getItem(USERS_KEY)) {
    localStorage.setItem(USERS_KEY, JSON.stringify([]));
  }
  if (!localStorage.getItem(APPOINTMENTS_KEY)) {
    localStorage.setItem(APPOINTMENTS_KEY, JSON.stringify([]));
  }
};

// --- Users & Auth ---
export const registerUser = (userData) => {
  const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
  if (users.find(u => u.email === userData.email)) {
    throw new Error('User with this email already exists');
  }
  const newUser = { ...userData, id: Date.now().toString(), role: userData.role || 'patient' };
  
  if (newUser.role === 'doctor') {
    const customDocs = JSON.parse(localStorage.getItem('hms_custom_doctors') || '[]');
    customDocs.push({
      id: newUser.id,
      name: `Dr. ${newUser.name}`,
      specialtyId: userData.specialtyId || 'general',
      experience: 'Newly Joined',
      rating: 5.0,
      about: 'A brilliant practitioner recently added to our roster.'
    });
    localStorage.setItem('hms_custom_doctors', JSON.stringify(customDocs));
  }

  users.push(newUser);
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
  return newUser;
};

export const loginUser = (email, password) => {
  const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
  const user = users.find(u => u.email === email && u.password === password);
  if (!user) {
    throw new Error('Invalid email or password');
  }
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
  return user;
};

export const logoutUser = () => {
  localStorage.removeItem(CURRENT_USER_KEY);
};

export const getCurrentUser = () => {
  const userStr = localStorage.getItem(CURRENT_USER_KEY);
  return userStr ? JSON.parse(userStr) : null;
};

// --- Doctors & Specialties ---
export const getSpecialties = () => specialties;

export const getDoctors = (specialtyId = null) => {
  const customDocs = JSON.parse(localStorage.getItem('hms_custom_doctors') || '[]');
  const allDocs = [...doctors, ...customDocs];
  if (specialtyId) {
    return allDocs.filter(d => d.specialtyId === specialtyId);
  }
  return allDocs;
};

export const getDoctorById = (id) => {
  const customDocs = JSON.parse(localStorage.getItem('hms_custom_doctors') || '[]');
  const allDocs = [...doctors, ...customDocs];
  return allDocs.find(d => d.id === id);
};

// --- Appointments ---
export const bookAppointment = (appointmentData) => {
  const appointments = JSON.parse(localStorage.getItem(APPOINTMENTS_KEY) || '[]');
  const newAppointment = {
    ...appointmentData,
    id: Date.now().toString(),
    status: 'scheduled',
    createdAt: new Date().toISOString()
  };
  appointments.push(newAppointment);
  localStorage.setItem(APPOINTMENTS_KEY, JSON.stringify(appointments));
  return newAppointment;
};

export const getUserAppointments = (userId) => {
  const appointments = JSON.parse(localStorage.getItem(APPOINTMENTS_KEY) || '[]');
  return appointments.filter(a => a.userId === userId).sort((a, b) => new Date(a.date) - new Date(b.date));
};

export const getDoctorAppointments = (doctorId) => {
  const appointments = JSON.parse(localStorage.getItem(APPOINTMENTS_KEY) || '[]');
  // Filter by doctorId. Note: Currently, doctor IDs are assigned dynamically if doctors register, but hardcoded doctors have 'd1', 'd2'.
  return appointments.filter(a => a.doctorId === doctorId).sort((a, b) => new Date(a.date) - new Date(b.date));
};
