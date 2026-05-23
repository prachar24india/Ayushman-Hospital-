export interface Doctor {
  id: string;
  name: string;
  role: string;
  specialization: string;
  qualification: string;
  experience: string;
  image: string;
  gender: 'Male' | 'Female';
  days: string[];
  timing: string;
  phone?: string;
  email?: string;
  languages: string[];
  about: string;
}

export interface Department {
  id: string;
  name: string;
  icon: string; // lucide class name or mapped icon key
  shortDescription: string;
  longDescription: string;
  doctors: string[]; // Doctor IDs
  services: string[];
  facilities: string[];
  image: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  details: string[];
  location: string;
  availability: string;
  image?: string;
}

export interface Testimonial {
  id: string;
  patientName: string;
  age: number;
  treatment: string;
  rating: number;
  comment: string;
  date: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Building' | 'ICU' | 'Rooms' | 'Reception' | 'Staff';
  image: string;
}

export interface AppointmentInput {
  patientName: string;
  patientAge: string;
  patientGender: string;
  patientPhone: string;
  patientEmail: string;
  departmentId: string;
  doctorId: string;
  appointmentDate: string;
  appointmentTime: string;
  symptoms: string;
}
