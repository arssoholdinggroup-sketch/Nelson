
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Measurement } from '../../types';

interface ProgressChartProps {
  data: Measurement[];
  dataKey: keyof Measurement;
  name: string;
  color: string;
  unit: string;
}

export const ProgressChart: React.FC<ProgressChartProps> = ({ data, dataKey, name, color, unit }) => {
  const formattedData = data.map(m => ({
    ...m,
    date: new Date(m.date).toLocaleDateString('es-ES', { month: 'short', day: 'numeric' })
  }));

  return (
    <div className="w-full h-64 mt-4">
      <h3 className="text-xl text-pink-800 mb-2 font-script">{name}</h3>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={formattedData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#d1d5db" />
          <XAxis dataKey="date" stroke="#4b5563" />
          <YAxis stroke="#4b5563" domain={['dataMin - 2', 'dataMax + 2']} />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: 'rgba(255, 255, 255, 0.8)', 
              borderColor: color,
              borderRadius: '0.75rem',
            }} 
            labelStyle={{ color: '#4b5563' }}
            formatter={(value) => [`${value} ${unit}`, name]}
          />
          <Legend />
          <Line type="monotone" dataKey={dataKey} name={name} stroke={color} strokeWidth={3} dot={{ r: 5 }} activeDot={{ r: 8 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};
