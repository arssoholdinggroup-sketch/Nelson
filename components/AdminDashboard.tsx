import React, { useState } from 'react';
import { Patient, Measurement, Note, Product, Appointment } from '../types';
import { Card } from './shared/Card';
import { ProgressChart } from './shared/ProgressChart';
import { BackIcon, EditIcon, PlusIcon, TrashIcon, CalendarIcon } from './Icons';
import { v4 as uuidv4 } from 'uuid';
import { ProductManagement } from './ProductManagement';

interface AdminDashboardProps {
  patients: Patient[];
  onLogout: () => void;
  updatePatient: (updatedPatient: Patient) => void;
  addPatient: (newPatient: Omit<Patient, 'id'>) => void;
  products: Product[];
  updateProduct: (product: Product) => void;
  deleteProduct: (productId: string) => void;
}

const emptyPatient: Omit<Patient, 'id'> = {
    name: '',
    cedula: '',
    age: 0,
    height: 0,
    initialWeight: 0,
    goal: '',
    contact: '',
    phone: '',
    avatarUrl: `https://picsum.photos/seed/${Date.now()}/200/200`,
    measurements: [],
    professionalNotes: [],
    appointments: [],
};

const MeasurementManager: React.FC<{
    measurements: Measurement[];
    onSave: (newMeasurements: Measurement[]) => void;
    onCancel: () => void;
}> = ({ measurements, onSave, onCancel }) => {
    const [localMeasurements, setLocalMeasurements] = useState(measurements);

    const handleMeasurementChange = (id: string, field: keyof Measurement, value: string) => {
        const numericValue = value === '' ? 0 : parseFloat(value);
        if (isNaN(numericValue)) return;
        
        setLocalMeasurements(prev =>
            prev.map(m => m.id === id ? { ...m, [field]: numericValue } : m)
        );
    };
    
    const handleDateChange = (id: string, value: string) => {
        setLocalMeasurements(prev =>
            prev.map(m => m.id === id ? { ...m, date: value } : m)
        );
    };

    const addMeasurement = () => {
        const newMeasurement: Measurement = {
            id: uuidv4(),
            date: new Date().toISOString().split('T')[0],
            weight: 0,
            waist: 0,
            abdomen: 0,
            hips: 0, // Default value, not shown in UI
            thigh: 0, // Default value, not shown in UI
        };
        setLocalMeasurements(prev => [...prev, newMeasurement]);
    };

    const deleteMeasurement = (id: string) => {
        setLocalMeasurements(prev => prev.filter(m => m.id !== id));
    };

    return (
        <Card className="mt-4">
            <h3 className="text-2xl text-pink-800 mb-4">Gestionar Medidas</h3>
            <div className="space-y-2 max-h-96 overflow-y-auto">
                {localMeasurements.map(m => (
                    <div key={m.id} className="grid grid-cols-1 md:grid-cols-5 gap-2 items-center p-2 bg-pink-50/50 rounded-lg">
                        <input type="date" value={m.date} onChange={e => handleDateChange(m.id, e.target.value)} className="md:col-span-1 border-gray-300 rounded-md p-1 text-sm" />
                        <input type="number" placeholder="Peso" value={m.weight} onChange={e => handleMeasurementChange(m.id, 'weight', e.target.value)} className="border-gray-300 rounded-md p-1 text-sm" />
                        <input type="number" placeholder="Cintura" value={m.waist} onChange={e => handleMeasurementChange(m.id, 'waist', e.target.value)} className="border-gray-300 rounded-md p-1 text-sm" />
                        <input type="number" placeholder="Abdomen" value={m.abdomen} onChange={e => handleMeasurementChange(m.id, 'abdomen', e.target.value)} className="border-gray-300 rounded-md p-1 text-sm" />
                        <button onClick={() => deleteMeasurement(m.id)} className="text-red-500 hover:text-red-700"><TrashIcon className="w-5 h-5 mx-auto"/></button>
                    </div>
                ))}
            </div>
            <button onClick={addMeasurement} className="mt-4 flex items-center gap-2 text-sm text-pink-600 font-semibold hover:text-pink-800">
                <PlusIcon className="w-4 h-4"/> Añadir Medición
            </button>
            <div className="flex justify-end gap-4 mt-4">
                <button onClick={onCancel} className="bg-gray-200 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-300">Cancelar</button>
                <button onClick={() => onSave(localMeasurements)} className="bg-pink-500 text-white px-4 py-2 rounded-lg hover:bg-pink-600">Guardar Medidas</button>
            </div>
        </Card>
    );
};

const PatientForm: React.FC<{
    initialData: Patient | Omit<Patient, 'id'>;
    onSave: (data: Patient | Omit<Patient, 'id'>) => void;
    onCancel: () => void;
    isNew: boolean;
}> = ({ initialData, onSave, onCancel, isNew }) => {
    const [formData, setFormData] = useState(initialData);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: (name === 'age' || name === 'height' || name === 'initialWeight') ? Number(value) : value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData);
    };

    return (
        <Card>
            <h2 className="text-3xl text-pink-800 mb-4">{isNew ? "Nueva Paciente" : `Editando a ${initialData.name}`}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Nombre Completo</label>
                        <input type="text" name="name" value={formData.name} onChange={handleInputChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-pink-500 focus:border-pink-500" required/>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Cédula</label>
                        <input type="text" name="cedula" value={formData.cedula} onChange={handleInputChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-pink-500 focus:border-pink-500" required/>
                    </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Edad</label>
                        <input type="number" name="age" value={formData.age} onChange={handleInputChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-pink-500 focus:border-pink-500" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Altura (cm)</label>
                        <input type="number" name="height" value={formData.height} onChange={handleInputChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-pink-500 focus:border-pink-500" />
                    </div>
                </div>
                 <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Email</label>
                        <input type="email" name="contact" value={formData.contact} onChange={handleInputChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-pink-500 focus:border-pink-500" />
                    </div>
                     <div>
                        <label className="block text-sm font-medium text-gray-700">Teléfono</label>
                        <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-pink-500 focus:border-pink-500" />
                    </div>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Objetivo</label>
                    <textarea name="goal" value={formData.goal} onChange={handleInputChange} rows={3} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-pink-500 focus:border-pink-500" />
                </div>
                <div className="flex justify-end gap-4">
                    <button type="button" onClick={onCancel} className="bg-gray-200 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-300">Cancelar</button>
                    <button type="submit" className="bg-pink-500 text-white px-4 py-2 rounded-lg hover:bg-pink-600">Guardar</button>
                </div>
            </form>
        </Card>
    )
};


const PatientDetail: React.FC<{ patient: Patient; onBack: () => void; updatePatient: (p: Patient) => void; }> = ({ patient, onBack, updatePatient }) => {
    const [noteText, setNoteText] = useState("");
    const [isManagingMeasurements, setIsManagingMeasurements] = useState(false);
    const [isAddingAppointment, setIsAddingAppointment] = useState(false);
    const [newAppointment, setNewAppointment] = useState({ procedure: '', date: ''});

    const addNote = () => {
        if (noteText.trim() === "") return;
        const newNote: Note = { date: new Date().toISOString().split('T')[0], text: noteText.trim() };
        const updatedPatient = { ...patient, professionalNotes: [...patient.professionalNotes, newNote]};
        updatePatient(updatedPatient);
        setNoteText("");
    };

    const addAppointment = () => {
        if(newAppointment.procedure.trim() === "" || newAppointment.date.trim() === "") return;
        const newApp: Appointment = {
            id: uuidv4(),
            procedure: newAppointment.procedure,
            date: newAppointment.date,
            completed: false,
        }
        const updatedPatient = { ...patient, appointments: [...patient.appointments, newApp] };
        updatePatient(updatedPatient);
        setNewAppointment({ procedure: '', date: ''});
        setIsAddingAppointment(false);
    }
    
    const deleteAppointment = (appointmentId: string) => {
        const updatedAppointments = patient.appointments.filter(app => app.id !== appointmentId);
        const updatedPatient = { ...patient, appointments: updatedAppointments };
        updatePatient(updatedPatient);
    };

    const handleSaveMeasurements = (newMeasurements: Measurement[]) => {
        const updatedPatient = { ...patient, measurements: newMeasurements };
        updatePatient(updatedPatient);
        setIsManagingMeasurements(false);
    }

    return (
        <div>
            <button onClick={onBack} className="flex items-center gap-2 mb-6 text-pink-700 hover:text-pink-900 font-semibold">
                <BackIcon className="w-5 h-5" />
                Volver a la lista
            </button>

            <Card>
                <div className="flex justify-between items-start">
                    <div className="flex flex-col md:flex-row items-center gap-6">
                        <img src={patient.avatarUrl} alt={patient.name} className="w-32 h-32 rounded-full object-cover border-4 border-pink-200" />
                        <div>
                            <h2 className="text-4xl text-pink-800">{patient.name}</h2>
                            <p className="text-gray-600">Cédula: {patient.cedula} | {patient.age} años | Altura: {patient.height}cm</p>
                            <p className="text-gray-700 mt-2 italic">"{patient.goal}"</p>
                            <div className="text-gray-500 text-sm mt-1 space-y-1">
                                <p>Email: {patient.contact}</p>
                                <p>Teléfono: {patient.phone}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
                <Card>
                     <div className="flex justify-between items-center mb-4">
                        <h3 className="text-3xl text-pink-800">Progreso de Medidas</h3>
                        <button onClick={() => setIsManagingMeasurements(prev => !prev)} className="text-sm bg-pink-100 text-pink-700 px-3 py-1 rounded-lg hover:bg-pink-200">
                           {isManagingMeasurements ? 'Cerrar' : 'Gestionar Medidas'}
                        </button>
                    </div>
                    {isManagingMeasurements ? (
                        <MeasurementManager 
                            measurements={patient.measurements} 
                            onSave={handleSaveMeasurements}
                            onCancel={() => setIsManagingMeasurements(false)}
                        />
                    ) : (
                        <>
                            <ProgressChart data={patient.measurements} dataKey="weight" name="Peso" color="#c026d3" unit="kg" />
                            <ProgressChart data={patient.measurements} dataKey="waist" name="Cintura" color="#db2777" unit="cm" />
                            <ProgressChart data={patient.measurements} dataKey="abdomen" name="Abdomen" color="#0d9488" unit="cm" />
                        </>
                    )}
                </Card>
                <div className="flex flex-col gap-6">
                    <Card>
                        <h3 className="text-3xl text-pink-800 mb-4">Próximas Citas</h3>
                        <ul className="space-y-3 mb-4">
                            {patient.appointments.filter(a => !a.completed).map(app => (
                                <li key={app.id} className="flex items-center justify-between p-2 bg-pink-50/50 rounded-lg">
                                    <div className="flex items-start space-x-3">
                                        <CalendarIcon className="w-5 h-5 text-pink-500 mt-1 flex-shrink-0"/>
                                        <div>
                                            <p className="font-semibold text-gray-800">{app.procedure}</p>
                                            <p className="text-sm text-gray-600">{new Date(app.date).toLocaleString('es-ES', { dateStyle: 'long', timeStyle: 'short' })}</p>
                                        </div>
                                    </div>
                                    <button onClick={() => deleteAppointment(app.id)} className="p-2 text-red-500 hover:text-red-700 rounded-full hover:bg-red-100/50">
                                        <TrashIcon className="w-5 h-5"/>
                                    </button>
                                </li>
                            ))}
                        </ul>
                        {isAddingAppointment ? (
                             <div className="mt-4 space-y-2">
                                <input type="text" placeholder="Procedimiento" value={newAppointment.procedure} onChange={e => setNewAppointment(p => ({...p, procedure: e.target.value}))} className="w-full px-3 py-2 border border-gray-300 rounded-lg"/>
                                <input type="datetime-local" value={newAppointment.date} onChange={e => setNewAppointment(p => ({...p, date: e.target.value}))} className="w-full px-3 py-2 border border-gray-300 rounded-lg"/>
                                <div className="flex justify-end gap-2">
                                    <button onClick={() => setIsAddingAppointment(false)} className="text-sm bg-gray-200 text-gray-800 px-3 py-1 rounded-lg">Cancelar</button>
                                    <button onClick={addAppointment} className="text-sm bg-pink-500 text-white px-3 py-1 rounded-lg">Guardar Cita</button>
                                </div>
                            </div>
                        ) : (
                            <button onClick={() => setIsAddingAppointment(true)} className="flex items-center gap-2 text-sm text-pink-600 font-semibold hover:text-pink-800">
                                <PlusIcon className="w-4 h-4"/> Añadir Cita
                            </button>
                        )}
                       
                    </Card>
                    <Card>
                        <h3 className="text-3xl text-pink-800 mb-4">Notas Profesionales</h3>
                        <div className="space-y-4 max-h-40 overflow-y-auto pr-2">
                            {patient.professionalNotes.slice().reverse().map((note, index) => (
                                <div key={index} className="p-3 bg-purple-50/60 rounded-lg">
                                    <p className="font-semibold text-sm text-purple-800">{new Date(note.date).toLocaleDateString('es-ES')}</p>
                                    <p className="text-gray-700">{note.text}</p>
                                </div>
                            ))}
                        </div>
                         <div className="mt-4 flex gap-2">
                            <input type="text" value={noteText} onChange={(e) => setNoteText(e.target.value)} placeholder="Añadir nueva nota..." className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400" />
                            <button onClick={addNote} className="bg-pink-500 text-white px-4 py-2 rounded-lg hover:bg-pink-600 transition-colors shrink-0">Guardar</button>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
};


export const AdminDashboard: React.FC<AdminDashboardProps> = ({ patients, onLogout, updatePatient, addPatient, products, updateProduct, deleteProduct }) => {
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [view, setView] = useState<'patients' | 'products'>('patients');
  const [isEditingOrAdding, setIsEditingOrAdding] = useState<Patient | Omit<Patient, 'id'> | null>(null);

  const handleUpdateAndSelectPatient = (updatedPatient: Patient) => {
    updatePatient(updatedPatient);
    setSelectedPatient(updatedPatient);
  }

  const handleEditPatient = (patient: Patient) => {
      setIsEditingOrAdding(patient);
  }

  const handleAddNewPatient = () => {
      setIsEditingOrAdding(emptyPatient);
  }

  const handleSavePatient = (data: Patient | Omit<Patient, 'id'>) => {
      if ('id' in data) {
          updatePatient(data);
      } else {
          addPatient(data);
      }
      setIsEditingOrAdding(null);
  }

  const renderPatientView = () => {
    if (isEditingOrAdding) {
        return <PatientForm 
            initialData={isEditingOrAdding}
            onSave={handleSavePatient}
            onCancel={() => setIsEditingOrAdding(null)}
            isNew={'id' in isEditingOrAdding === false}
        />
    }
    if (selectedPatient) {
        return <PatientDetail patient={selectedPatient} onBack={() => setSelectedPatient(null)} updatePatient={handleUpdateAndSelectPatient} />
    }
    return (
        <Card>
            <div className="flex justify-between items-center mb-4">
                 <h2 className="text-3xl text-pink-800">Lista de Pacientes</h2>
                 <button onClick={handleAddNewPatient} className="flex items-center gap-2 bg-pink-500 text-white px-4 py-2 rounded-lg hover:bg-pink-600 transition-colors">
                    <PlusIcon className="w-5 h-5"/> Añadir Paciente
                </button>
            </div>
           
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {patients.map(patient => (
                <div key={patient.id} className="bg-white/80 p-4 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-between">
                    <div onClick={() => setSelectedPatient(patient)} className="flex items-center gap-4 cursor-pointer flex-grow">
                        <img src={patient.avatarUrl} alt={patient.name} className="w-16 h-16 rounded-full object-cover border-2 border-pink-200"/>
                        <div>
                            <h3 className="text-xl font-bold text-gray-800">{patient.name}</h3>
                            <p className="text-gray-600 text-sm">Ver expediente</p>
                        </div>
                    </div>
                     <button onClick={() => handleEditPatient(patient)} className="p-2 text-pink-600 hover:text-pink-800 rounded-full hover:bg-pink-100/50">
                        <EditIcon className="w-5 h-5"/>
                    </button>
                </div>
            ))}
            </div>
        </Card>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-4xl md:text-5xl text-pink-900">Panel de Administración</h1>
        <button
          onClick={onLogout}
          className="bg-pink-500 text-white px-4 py-2 rounded-lg shadow hover:bg-pink-600 transition-colors"
        >
          Salir
        </button>
      </div>

       <div className="mb-6 flex items-center justify-center gap-4 bg-white/50 backdrop-blur-sm p-2 rounded-xl max-w-md mx-auto">
            <button onClick={() => setView('patients')} className={`w-full py-2 px-4 rounded-lg transition-colors ${view === 'patients' ? 'bg-pink-500 text-white shadow' : 'text-gray-600 hover:bg-pink-100'}`}>Pacientes</button>
            <button onClick={() => setView('products')} className={`w-full py-2 px-4 rounded-lg transition-colors ${view === 'products' ? 'bg-pink-500 text-white shadow' : 'text-gray-600 hover:bg-pink-100'}`}>Productos</button>
      </div>

      {view === 'patients' ? renderPatientView() : <ProductManagement products={products} onUpdateProduct={updateProduct} onDeleteProduct={deleteProduct} />}

    </div>
  );
};