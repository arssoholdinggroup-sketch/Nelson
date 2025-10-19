import React, { useState, useCallback, useMemo } from 'react';
import { LoginScreen } from './components/LoginScreen';
import { AdminDashboard } from './components/AdminDashboard';
import { PatientDashboard } from './components/PatientDashboard';
import { UserRole, Patient, Product } from './types';
import { MOCK_PATIENTS, MOCK_PRODUCTS } from './constants';
import { v4 as uuidv4 } from 'uuid';

function App() {
  const [patients, setPatients] = useState<Patient[]>(MOCK_PATIENTS);
  const [products, setProducts] = useState<Product[]>(MOCK_PRODUCTS);
  const [currentUser, setCurrentUser] = useState<{ role: UserRole; patientId?: number }>({ role: UserRole.NONE });

  const handleLogin = useCallback((role: UserRole, patientId?: number) => {
    setCurrentUser({ role, patientId });
  }, []);

  const handleLogout = useCallback(() => {
    setCurrentUser({ role: UserRole.NONE });
  }, []);

  const updatePatient = useCallback((updatedPatient: Patient) => {
    setPatients(prevPatients => 
      prevPatients.map(p => p.id === updatedPatient.id ? updatedPatient : p)
    );
  }, []);
  
  const addPatient = useCallback((newPatientData: Omit<Patient, 'id'>) => {
      const newPatient: Patient = {
          ...newPatientData,
          id: Date.now(), // Simple unique ID
      };
      setPatients(prev => [...prev, newPatient]);
  }, []);

  const updateProduct = useCallback((productToUpdate: Product) => {
    setProducts(prev => {
        const exists = prev.some(p => p.id === productToUpdate.id);
        if (exists) {
            return prev.map(p => p.id === productToUpdate.id ? productToUpdate : p);
        }
        // If it doesn't exist, it's a new product
        return [...prev, { ...productToUpdate, id: uuidv4() }];
    });
  }, []);

  const deleteProduct = useCallback((productId: string) => {
    setProducts(prev => prev.filter(p => p.id !== productId));
  }, []);


  const selectedPatient = useMemo(() => {
    if (currentUser.role === UserRole.PATIENT && currentUser.patientId) {
      return patients.find(p => p.id === currentUser.patientId);
    }
    return undefined;
  }, [currentUser, patients]);

  const renderContent = () => {
    switch (currentUser.role) {
      case UserRole.ADMIN:
        return <AdminDashboard 
                    patients={patients} 
                    onLogout={handleLogout} 
                    updatePatient={updatePatient}
                    addPatient={addPatient}
                    products={products}
                    updateProduct={updateProduct}
                    deleteProduct={deleteProduct}
                />;
      case UserRole.PATIENT:
        if (selectedPatient) {
          return <PatientDashboard patient={selectedPatient} onLogout={handleLogout} products={products} />;
        }
        // Fallback if patient not found
        return <LoginScreen onLogin={handleLogin} patients={patients} />;
      case UserRole.NONE:
      default:
        return <LoginScreen onLogin={handleLogin} patients={patients} />;
    }
  };

  return (
    <div 
      className="min-h-screen bg-fixed bg-cover bg-center"
      style={{ backgroundImage: "url('https://images.unsplash.com/photo-1518621736915-f3b1c41bfd00?q=80&w=2560&auto=format&fit=crop')" }}
    >
      <main className="min-h-screen bg-gradient-to-br from-pink-50/50 via-purple-50/40 to-white/30">
        {renderContent()}
      </main>
    </div>
  );
}

export default App;