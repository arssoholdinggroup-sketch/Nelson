import React from 'react';
import { Patient, Product } from '../types';
import { Card } from './shared/Card';
import { ProgressChart } from './shared/ProgressChart';
import { AiAdvisor } from './AiAdvisor';
import { WeightIcon, TapeMeasureIcon, CalendarIcon, ShareIcon } from './Icons';
import { ProductCatalog } from './ProductCatalog';


interface PatientDashboardProps {
  patient: Patient;
  onLogout: () => void;
  products: Product[];
}

const StatCard: React.FC<{ icon: React.ReactNode; label: string; value: string; unit: string; }> = ({ icon, label, value, unit }) => (
  <Card className="flex items-center p-4">
    <div className="p-3 bg-pink-100 rounded-full mr-4">
      {icon}
    </div>
    <div>
      <p className="text-sm text-gray-600">{label}</p>
      <p className="text-2xl font-bold text-pink-800">{value} <span className="text-lg font-normal">{unit}</span></p>
    </div>
  </Card>
);

export const PatientDashboard: React.FC<PatientDashboardProps> = ({ patient, onLogout, products }) => {
  const latestMeasurement = patient.measurements[patient.measurements.length - 1];
  const upcomingAppointments = patient.appointments.filter(a => !a.completed).sort((a,b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  
  const handleShare = async () => {
    const shareData = {
        title: 'Clínica de Belleza Meraki',
        text: `¡Estoy usando la app de Clínica de Belleza Meraki para seguir mi progreso! Te la recomiendo.`,
        url: window.location.href,
    };
    try {
        if (navigator.share) {
            await navigator.share(shareData);
        } else {
            alert('La función de compartir no es compatible con tu navegador.');
        }
    } catch (err) {
        console.error('Error sharing:', err);
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-8">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-4xl md:text-5xl text-pink-900">Hola, {patient.name.split(' ')[0]}</h1>
          <p className="text-gray-600 mt-1">¡Bienvenida a tu espacio de bienestar!</p>
        </div>
        <div className="flex items-center gap-2">
            {navigator.share && (
                <button
                    onClick={handleShare}
                    className="bg-purple-500 text-white p-2.5 rounded-full shadow hover:bg-purple-600 transition-colors"
                    title="Compartir App"
                >
                    <ShareIcon className="w-5 h-5"/>
                </button>
            )}
            <button
            onClick={onLogout}
            className="bg-pink-500 text-white px-4 py-2 rounded-lg shadow hover:bg-pink-600 transition-colors"
            >
            Salir
            </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard icon={<WeightIcon className="w-6 h-6 text-pink-600"/>} label="Peso Actual" value={String(latestMeasurement.weight)} unit="kg" />
          <StatCard icon={<TapeMeasureIcon className="w-6 h-6 text-purple-600"/>} label="Cintura" value={String(latestMeasurement.waist)} unit="cm" />
          <StatCard icon={<TapeMeasureIcon className="w-6 h-6 text-purple-600"/>} label="Abdomen" value={String(latestMeasurement.abdomen)} unit="cm" />
          <StatCard icon={<CalendarIcon className="w-6 h-6 text-teal-600"/>} label="Próximas Citas" value={String(upcomingAppointments.length)} unit="" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card>
            <h2 className="text-3xl text-pink-800 mb-4">Tu Progreso</h2>
            <ProgressChart data={patient.measurements} dataKey="weight" name="Peso" color="#c026d3" unit="kg" />
            <ProgressChart data={patient.measurements} dataKey="waist" name="Cintura" color="#db2777" unit="cm" />
            <ProgressChart data={patient.measurements} dataKey="abdomen" name="Abdomen" color="#0d9488" unit="cm" />
          </Card>
        </div>

        <div className="flex flex-col gap-8">
          <Card>
            <h2 className="text-3xl text-pink-800 mb-4">Próximas Citas</h2>
            <ul className="space-y-4">
              {upcomingAppointments.length > 0 ? upcomingAppointments.map(app => (
                <li key={app.id} className="flex items-start space-x-3 p-3 bg-pink-50/50 rounded-lg">
                  <CalendarIcon className="w-6 h-6 text-pink-500 mt-1"/>
                  <div>
                    <p className="font-semibold text-gray-800">{app.procedure}</p>
                    <p className="text-sm text-gray-600">{new Date(app.date).toLocaleString('es-ES', { dateStyle: 'long', timeStyle: 'short' })}</p>
                  </div>
                </li>
              )) : (
                <p className="text-gray-500">No tienes citas programadas.</p>
              )}
            </ul>
          </Card>
          <Card>
            <h2 className="text-3xl text-pink-800 mb-2">Tu Objetivo</h2>
            <p className="text-gray-700 italic">"{patient.goal}"</p>
          </Card>
        </div>
      </div>
      
      <AiAdvisor patient={patient} />

      <ProductCatalog products={products} />
    </div>
  );
};