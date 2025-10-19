
import { GoogleGenAI } from "@google/genai";
import { Patient, AdviceType } from '../types';

const getAiClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API_KEY environment variable not set");
  }
  return new GoogleGenAI({ apiKey });
};

const getPrompt = (type: AdviceType, patient: Patient): string => {
  const latestMeasurement = patient.measurements[patient.measurements.length - 1];
  const basePrompt = `Actúa como un consejero experto y empático para una mujer en un proceso de mejora estética.
  Datos de la paciente:
  - Edad: ${patient.age} años
  - Altura: ${patient.height} cm
  - Peso actual: ${latestMeasurement.weight} kg
  - Objetivo: ${patient.goal}
  
  Basado en estos datos, proporciona un consejo breve, positivo, accionable y motivador en español.`;

  switch (type) {
    case AdviceType.NUTRITION:
      return `${basePrompt} El consejo debe ser de nutrición. Enfócate en un solo hábito saludable fácil de incorporar. No seas genérico.`;
    case AdviceType.PSYCHOLOGY:
      return `${basePrompt} El consejo debe ser de bienestar psicológico. Enfócate en la autoaceptación y el manejo del estrés durante su proceso.`;
    case AdviceType.MOTIVATION:
      return `${basePrompt} El consejo debe ser de motivación personal. Dale una frase o idea poderosa para que continúe con su progreso y se sienta orgullosa.`;
    default:
      return basePrompt;
  }
};

export const generateAdvice = async (type: AdviceType, patient: Patient): Promise<string> => {
  try {
    const ai = getAiClient();
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash", // Using a text-focused model for advice
      contents: getPrompt(type, patient),
    });

    return response.text;
  } catch (error) {
    console.error("Error generating advice:", error);
    return "Hubo un error al generar el consejo. Por favor, inténtalo de nuevo más tarde.";
  }
};
