
import React from 'react';
import type { Option } from '../types';

interface OptionGroupProps {
  title: string;
  options: Option[];
  selectedValue: string;
  onSelect: (value: string) => void;
  gridCols?: number;
  disabled?: boolean;
}

const OptionGroup: React.FC<OptionGroupProps> = ({ title, options, selectedValue, onSelect, gridCols = 2, disabled = false }) => {
  const gridClass = `grid-cols-${gridCols}`;
  
  return (
    <div className="mb-6">
      <h3 className="text-sm font-medium text-slate-300 mb-2">{title}</h3>
      <div className={`grid ${gridClass} gap-2`}>
        {options.map((option) => (
          <button
            key={option.id}
            onClick={() => onSelect(option.id)}
            disabled={disabled}
            className={`px-4 py-2 text-sm rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-sky-500 disabled:opacity-50 disabled:cursor-not-allowed ${
              selectedValue === option.id
                ? 'bg-white text-slate-900 font-semibold'
                : 'bg-slate-700 hover:bg-slate-600'
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default OptionGroup;