import React from 'react';

interface ScoreGaugeProps {
  score: number;
  label: string;
  type: 'value' | 'effectiveness';
  size?: 'sm' | 'md' | 'lg';
}

const ScoreGauge: React.FC<ScoreGaugeProps> = ({ score, label, type, size = 'md' }) => {
  // Color logic
  let colorClass = 'text-green-500 border-green-500';
  if (score < 60) colorClass = 'text-brand-coral border-brand-coral';
  else if (score < 80) colorClass = 'text-brand-yellow border-brand-yellow';
  else if (type === 'value') colorClass = 'text-brand-cyan border-brand-cyan'; // Value gets primary brand color if high
  
  const sizeClass = size === 'sm' ? 'w-10 h-10 text-xs' : size === 'lg' ? 'w-20 h-20 text-xl' : 'w-14 h-14 text-sm';
  const labelClass = size === 'sm' ? 'text-[10px]' : 'text-xs';

  return (
    <div className="flex flex-col items-center">
      <div className={`rounded-full border-4 flex items-center justify-center font-bold bg-white ${colorClass} ${sizeClass}`}>
        {Math.round(score)}
      </div>
      <span className={`mt-1 font-medium text-gray-500 uppercase tracking-wide ${labelClass}`}>{label}</span>
    </div>
  );
};

export default ScoreGauge;