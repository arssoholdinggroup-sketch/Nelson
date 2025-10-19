
import React, { useState, useCallback } from 'react';
import { Patient, AdviceType } from '../types';
import { generateAdvice } from '../services/geminiService';
import { Card } from './shared/Card';
import { NutritionIcon, PsychologyIcon, MotivationIcon } from './Icons';

interface AiAdvisorProps {
  patient: Patient;
}

const AdviceButton: React.FC<{
  Icon: React.ElementType;
  label: string;
  onClick: () => void;
  isLoading: boolean;
}> = ({ Icon, label, onClick, isLoading }) => (
  <button
    onClick={onClick}
    disabled={isLoading}
    className="flex flex-col items-center justify-center space-y-2 p-4 w-full bg-pink-100/50 hover:bg-pink-200/70 transition-all duration-300 rounded-xl shadow-md disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105"
  >
    <Icon className="w-10 h-10 text-pink-600" />
    <span className="text-pink-800 font-semibold text-center">{label}</span>
  </button>
);

export const AiAdvisor: React.FC<AiAdvisorProps> = ({ patient }) => {
  const [advice, setAdvice] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const handleGetAdvice = useCallback(async (type: AdviceType) => {
    setIsLoading(true);
    setError('');
    setAdvice('');
    try {
      const result = await generateAdvice(type, patient);
      setAdvice(result);
    } catch (err) {
      setError('No se pudo obtener el consejo. Inténtalo de nuevo.');
    } finally {
      setIsLoading(false);
    }
  }, [patient]);

  return (
    <Card className="mt-6">
      <h2 className="text-3xl text-pink-800 mb-4">Consejos de Bienestar IA</h2>
      <p className="text-gray-600 mb-6">Recibe consejos personalizados para apoyar tu proceso. Selecciona una categoría:</p>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <AdviceButton Icon={NutritionIcon} label="Consejo Nutricional" onClick={() => handleGetAdvice(AdviceType.NUTRITION)} isLoading={isLoading} />
        <AdviceButton Icon={PsychologyIcon} label="Bienestar Emocional" onClick={() => handleGetAdvice(AdviceType.PSYCHOLOGY)} isLoading={isLoading} />
        <AdviceButton Icon={MotivationIcon} label="Motivación Personal" onClick={() => handleGetAdvice(AdviceType.MOTIVATION)} isLoading={isLoading} />
      </div>

      {isLoading && (
        <div className="text-center p-6 bg-pink-50/50 rounded-lg">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-500 mx-auto"></div>
          <p className="mt-4 text-pink-700">Generando un consejo especial para ti...</p>
        </div>
      )}

      {error && <p className="text-red-500 text-center">{error}</p>}
      
      {advice && (
        <div className="mt-6 p-6 bg-purple-50/60 rounded-xl border-l-4 border-purple-400">
          <h3 className="text-2xl text-purple-800 mb-2 font-script">Tu consejo de hoy:</h3>
          <p className="text-gray-700 whitespace-pre-wrap">{advice}</p>
        </div>
      )}
    </Card>
  );
};
