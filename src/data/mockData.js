export const specialties = [
  { id: 'cardio', name: 'Cardiology', icon: 'Heart', description: 'Heart and cardiovascular system' },
  { id: 'neuro', name: 'Neurology', icon: 'Brain', description: 'Nervous system and brain disorders' },
  { id: 'ortho', name: 'Orthopedics', icon: 'Bone', description: 'Bones, joints, and musculoskeletal system' },
  { id: 'pedia', name: 'Pediatrics', icon: 'Baby', description: 'Infants, children, and adolescents' },
  { id: 'derma', name: 'Dermatology', icon: 'ScanFace', description: 'Skin, hair, and nail conditions' },
  { id: 'general', name: 'General Medicine', icon: 'Stethoscope', description: 'Primary care and general health' }
];

export const doctors = [
  { id: 'd1', name: 'Dr. Sarah Smith', specialtyId: 'cardio', experience: '15 years', rating: 4.8, about: 'Expert in interventional cardiology.' },
  { id: 'd2', name: 'Dr. James Wilson', specialtyId: 'neuro', experience: '12 years', rating: 4.9, about: 'Specializes in neurological disorders and stroke treatment.' },
  { id: 'd3', name: 'Dr. Emily Chen', specialtyId: 'ortho', experience: '8 years', rating: 4.7, about: 'Sports medicine and joint replacement specialist.' },
  { id: 'd4', name: 'Dr. Michael Brown', specialtyId: 'pedia', experience: '20 years', rating: 5.0, about: 'Compassionate pediatric care for all ages.' },
  { id: 'd5', name: 'Dr. Lisa Davis', specialtyId: 'derma', experience: '10 years', rating: 4.6, about: 'Advanced treatments for skin conditions and cosmetic dermatology.' },
  { id: 'd6', name: 'Dr. Robert Johnson', specialtyId: 'general', experience: '25 years', rating: 4.9, about: 'Experienced diagnostician and primary care provider.' },
  { id: 'd7', name: 'Dr. Amanda Taylor', specialtyId: 'cardio', experience: '7 years', rating: 4.5, about: 'Specializes in preventive cardiology.' }
];

export const mockMedicines = [
  { id: 'm1', name: 'Paracetamol', useFor: ['fever', 'headache', 'pain'] },
  { id: 'm2', name: 'Ibuprofen', useFor: ['pain', 'inflammation', 'swelling', 'muscle ache'] },
  { id: 'm3', name: 'Loratadine', useFor: ['allergy', 'sneezing', 'runny nose', 'itching'] },
  { id: 'm4', name: 'Omeprazole', useFor: ['acidity', 'heartburn', 'stomach pain'] },
  { id: 'm5', name: 'Amoxicillin', useFor: ['infection', 'bacterial'], prescriptionRequired: true },
  { id: 'm6', name: 'Cough Syrup (Guaifenesin)', useFor: ['cough', 'chest congestion'] }
];
