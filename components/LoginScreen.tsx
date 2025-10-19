import React, { useState, useEffect } from 'react';
import { UserRole, Patient } from '../types';
import { DownloadIcon, ShareIcon } from './Icons';

interface LoginScreenProps {
  onLogin: (role: UserRole, patientId?: number) => void;
  patients: Patient[];
}

// Extend the Window interface to include our deferred prompt
declare global {
  interface Window {
    deferredPrompt: any;
  }
}

const InstallInstructionsModal = ({ onClose }: { onClose: () => void }) => (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
        <div className="bg-white rounded-2xl p-6 max-w-sm w-full text-left shadow-xl">
            <h3 className="text-2xl font-bold text-pink-800 mb-4">Cómo Instalar la App</h3>
            <div className="space-y-4 text-gray-700">
                <div>
                    <h4 className="font-semibold text-gray-800">📱 En Android (con Chrome):</h4>
                    <p className="text-sm">1. Toca el menú de los tres puntitos (⋮) en la esquina superior derecha.</p>
                    <p className="text-sm">2. Selecciona la opción **"Instalar aplicación"**.</p>
                </div>
                <div>
                    <h4 className="font-semibold text-gray-800">📱 En iPhone (con Safari):</h4>
                    <p className="text-sm">1. Toca el ícono de Compartir (un cuadrado con una flecha hacia arriba).</p>
                    <p className="text-sm">2. Desliza hacia arriba y selecciona **"Añadir a la pantalla de inicio"**.</p>
                </div>
            </div>
            <button
                onClick={onClose}
                className="mt-6 w-full bg-pink-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-pink-600 transition-colors"
            >
                Entendido
            </button>
        </div>
    </div>
);


export const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin, patients }) => {
  const [cedulaInput, setCedulaInput] = useState('');
  const [patientError, setPatientError] = useState('');
  
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [adminPassword, setAdminPassword] = useState('');
  const [adminError, setAdminError] = useState('');

  const [canShare, setCanShare] = useState(false);
  const [showInstallInstructions, setShowInstallInstructions] = useState(false);


  useEffect(() => {
    if (navigator.share) {
        setCanShare(true);
    }

    const handleBeforeInstallPrompt = (e: Event) => {
      // Prevent the mini-infobar from appearing on mobile
      e.preventDefault();
      // Stash the event so it can be triggered later.
      window.deferredPrompt = e;
      console.log('beforeinstallprompt event fired and stashed');
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstallClick = () => {
    const promptEvent = window.deferredPrompt;
    if (promptEvent) {
        promptEvent.prompt();
        promptEvent.userChoice.then((choiceResult: { outcome: 'accepted' | 'dismissed' }) => {
            if (choiceResult.outcome === 'accepted') {
                console.log('User accepted the install prompt');
            } else {
                console.log('User dismissed the install prompt');
            }
            // We can only use the prompt once.
            window.deferredPrompt = null;
        });
    } else {
        // Fallback for browsers that don't support `beforeinstallprompt` or if it hasn't fired yet.
        setShowInstallInstructions(true);
    }
  };


  const handleShare = async () => {
    const shareData = {
        title: 'Clínica de Belleza Meraki',
        text: '¡Descubre la app para seguir tu progreso de belleza y bienestar!',
        url: window.location.href,
    };
    try {
        if (navigator.share) {
            await navigator.share(shareData);
        }
    } catch (err) {
        console.error('Error sharing:', err);
    }
  };

  const handleAdminSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAdminError('');
    if (adminPassword === "Meraki") {
      onLogin(UserRole.ADMIN);
    } else {
      setAdminError("Contraseña incorrecta.");
    }
  };

  const handlePatientLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setPatientError('');
    const foundPatient = patients.find(p => p.cedula === cedulaInput);
    if (foundPatient) {
      onLogin(UserRole.PATIENT, foundPatient.id);
    } else {
      setPatientError('No se encontró ninguna paciente con esa cédula.');
    }
  };
  
  const renderAdminLogin = () => (
    <form onSubmit={handleAdminSubmit} className="space-y-4">
      <label htmlFor="admin-password" className="text-gray-700">
          Contraseña de Administradora
      </label>
      <input 
          id="admin-password"
          type="password"
          value={adminPassword}
          onChange={(e) => setAdminPassword(e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-pink-400 text-center"
          placeholder="Tu Contraseña"
          autoFocus
      />
      {adminError && <p className="text-red-500 text-sm">{adminError}</p>}
      <button
          type="submit"
          className="w-full bg-pink-500 text-white font-bold py-3 px-4 rounded-lg shadow-lg hover:bg-pink-600 transition-all duration-300 transform hover:scale-105"
      >
          Ingresar
      </button>
      <button
          type="button"
          onClick={() => {
              setShowAdminLogin(false);
              setAdminError('');
              setAdminPassword('');
          }}
          className="w-full text-gray-600 font-semibold py-2 px-4 rounded-lg hover:bg-gray-200/70 transition-colors"
      >
          Volver
      </button>
    </form>
  );

  const renderInitialView = () => (
      <>
          <button
            onClick={() => setShowAdminLogin(true)}
            className="w-full bg-pink-500 text-white font-bold py-3 px-4 rounded-lg shadow-lg hover:bg-pink-600 transition-all duration-300 transform hover:scale-105"
          >
            Soy Administradora
          </button>
          
          <div className="border-t border-pink-200 my-6"></div>

          <form onSubmit={handlePatientLogin} className="space-y-4">
            <label htmlFor="cedula" className="text-gray-700">
                Ingresa con tu número de cédula
            </label>
            <input 
                id="cedula"
                type="password"
                value={cedulaInput}
                onChange={(e) => setCedulaInput(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-400 text-center"
                placeholder="Tu Cédula"
            />
            {patientError && <p className="text-red-500 text-sm">{patientError}</p>}
            <button
                type="submit"
                className="w-full bg-purple-500 text-white font-bold py-3 px-4 rounded-lg shadow-lg hover:bg-purple-600 transition-all duration-300 transform hover:scale-105"
            >
                Ingresar como Paciente
            </button>
          </form>
      </>
  );


  return (
    <div className="min-h-screen flex items-center justify-center p-4">
       {showInstallInstructions && <InstallInstructionsModal onClose={() => setShowInstallInstructions(false)} />}
      <div className="max-w-md w-full text-center bg-white/70 backdrop-blur-sm p-8 rounded-2xl shadow-2xl">
        <h1 className="text-6xl text-pink-800 mb-2">Bienvenida</h1>
        <h2 className="text-2xl text-gray-600 mb-8 font-script">Clínica de Belleza IA</h2>
        
        <div className="space-y-6">
          {showAdminLogin ? renderAdminLogin() : renderInitialView()}
        </div>
        
        <div className="border-t border-pink-200 mt-6 pt-4 flex flex-col sm:flex-row gap-4">
            <button
                onClick={handleInstallClick}
                className="w-full flex items-center justify-center gap-2 bg-green-500 text-white font-semibold py-3 px-4 rounded-lg hover:bg-green-600 transition-colors shadow"
            >
                <DownloadIcon className="w-5 h-5" />
                Instalar App
            </button>
            {canShare && (
                <button
                    onClick={handleShare}
                    className="w-full flex items-center justify-center gap-2 bg-white text-pink-600 font-semibold py-3 px-4 rounded-lg hover:bg-pink-100/70 transition-colors border border-pink-200 shadow"
                >
                    <ShareIcon className="w-5 h-5" />
                    Compartir
                </button>
            )}
        </div>

      </div>
    </div>
  );
};