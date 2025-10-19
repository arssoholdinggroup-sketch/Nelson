export interface Measurement {
  id: string; // Unique ID for each measurement
  date: string; // "YYYY-MM-DD"
  weight: number; // in kg
  waist: number; // in cm
  hips: number; // in cm
  thigh: number; // in cm
  abdomen: number; // in cm
}

export interface Note {
  date: string;
  text: string;
}

export interface Appointment {
  id: string;
  date: string; // "YYYY-MM-DDTHH:mm"
  procedure: string;
  completed: boolean;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
}

export interface Patient {
  id: number;
  cedula: string;
  name: string;
  age: number;
  initialWeight: number;
  height: number; // in cm
  goal: string;
  contact: string; // email
  phone: string;
  avatarUrl: string;
  measurements: Measurement[];
  professionalNotes: Note[];
  appointments: Appointment[];
}

export enum UserRole {
  ADMIN = 'ADMIN',
  PATIENT = 'PATIENT',
  NONE = 'NONE'
}

export enum AdviceType {
  NUTRITION = 'NUTRITION',
  PSYCHOLOGY = 'PSYCHOLOGY',
  MOTIVATION = 'MOTIVATION'
}