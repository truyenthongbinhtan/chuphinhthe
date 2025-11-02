
import React from 'react';
import type { CheckboxOptionType } from '../types';

interface CheckboxOptionProps {
    option: CheckboxOptionType;
    isChecked: boolean;
    onChange: (id: string, checked: boolean) => void;
}

const CheckboxOption: React.FC<CheckboxOptionProps> = ({ option, isChecked, onChange }) => {
    return (
        <label htmlFor={option.id} className="flex items-center space-x-2 cursor-pointer text-slate-300 hover:text-white">
            <input
                id={option.id}
                type="checkbox"
                checked={isChecked}
                onChange={(e) => onChange(option.id, e.target.checked)}
                className="w-4 h-4 rounded bg-slate-600 border-slate-500 text-sky-500 focus:ring-sky-500"
            />
            {option.icon && <span className="text-yellow-400">{option.icon}</span>}
            <span className="text-sm">{option.label}</span>
        </label>
    );
};

export default CheckboxOption;
