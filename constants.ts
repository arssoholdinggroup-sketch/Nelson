import { Patient, Product } from './types';
import { v4 as uuidv4 } from 'uuid';


export const MOCK_PATIENTS: Patient[] = [
  {
    id: 1,
    cedula: "1111",
    name: "Sofía Martínez",
    age: 28,
    initialWeight: 75,
    height: 165,
    goal: "Reducción de medidas y tonificación corporal.",
    contact: "sofia.martinez@email.com",
    phone: "555-123-4567",
    avatarUrl: "https://picsum.photos/seed/sofia/200/200",
    measurements: [
      { id: uuidv4(), date: "2024-05-01", weight: 75, waist: 90, hips: 110, thigh: 60, abdomen: 95 },
      { id: uuidv4(), date: "2024-05-15", weight: 73, waist: 87, hips: 108, thigh: 59, abdomen: 92 },
      { id: uuidv4(), date: "2024-06-01", weight: 71.5, waist: 85, hips: 106, thigh: 58, abdomen: 89 },
      { id: uuidv4(), date: "2024-06-15", weight: 70, waist: 82, hips: 104, thigh: 56.5, abdomen: 86 },
    ],
    professionalNotes: [
      { date: "2024-05-01", text: "Inicio de tratamiento de cavitación. Paciente motivada." },
      { date: "2024-06-01", text: "Excelente adherencia al plan nutricional. Se recomienda agregar ejercicios de fuerza." }
    ],
    appointments: [
        { id: 'a1', date: "2024-07-10T10:00", procedure: "Cavitación", completed: false },
        { id: 'a2', date: "2024-07-17T11:30", procedure: "Radiofrecuencia", completed: false },
        { id: 'a3', date: "2024-06-20T09:00", procedure: "Drenaje Linfático", completed: true },
    ]
  },
  {
    id: 2,
    cedula: "2222",
    name: "Valentina Gómez",
    age: 34,
    initialWeight: 68,
    height: 170,
    goal: "Mejorar la calidad de la piel y reducir celulitis.",
    contact: "valentina.gomez@email.com",
    phone: "555-987-6543",
    avatarUrl: "https://picsum.photos/seed/valentina/200/200",
    measurements: [
        { id: uuidv4(), date: "2024-05-10", weight: 68, waist: 85, hips: 105, thigh: 58, abdomen: 90 },
        { id: uuidv4(), date: "2024-05-24", weight: 67, waist: 83, hips: 104, thigh: 57, abdomen: 88 },
        { id: uuidv4(), date: "2024-06-07", weight: 66.5, waist: 81, hips: 102, thigh: 56, abdomen: 86 },
        { id: uuidv4(), date: "2024-06-21", weight: 66, waist: 80, hips: 101, thigh: 55.5, abdomen: 85 },
    ],
    professionalNotes: [
        { date: "2024-05-10", text: "Comienza con tratamiento de mesoterapia para celulitis." },
        { date: "2024-06-07", text: "Resultados visibles en la textura de la piel. Paciente refiere sentirse con más energía." }
    ],
    appointments: [
        { id: 'b1', date: "2024-07-12T14:00", procedure: "Mesoterapia", completed: false },
        { id: 'b2', date: "2024-07-26T14:00", procedure: "Mesoterapia", completed: false },
        { id: 'b3', date: "2024-06-14T15:00", procedure: "Consulta Nutricional", completed: true },
    ]
  }
];

export const MOCK_PRODUCTS: Product[] = [
    {
        id: uuidv4(),
        name: "Sérum Facial con Ácido Hialurónico",
        price: 29.99,
        imageUrl: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: uuidv4(),
        name: "Crema Corporal Reafirmante",
        price: 45.50,
        imageUrl: "https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: uuidv4(),
        name: "Exfoliante de Café y Coco",
        price: 18.00,
        imageUrl: "https://images.unsplash.com/photo-1598549952598-51833ed73e93?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: uuidv4(),
        name: "Mascarilla de Arcilla Rosa",
        price: 22.75,
        imageUrl: "https://images.unsplash.com/photo-1628088306653-8b746d5d59a4?q=80&w=800&auto=format&fit=crop"
    }
];

// A simple UUID generator, you might want a more robust one in a real app
export { v4 as uuidv4 } from 'uuid';