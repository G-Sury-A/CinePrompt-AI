import React from 'react';

interface InputSectionProps {
  label: string;
  subLabel?: string;
  children: React.ReactNode;
  icon?: React.ReactNode;
}

export const InputSection: React.FC<InputSectionProps> = ({ label, subLabel, children, icon }) => {
  return (
    <div className="bg-dark-900 border border-white/5 rounded-xl p-6 transition-all hover:border-white/10">
      <div className="flex items-start gap-3 mb-4">
        {icon && <div className="text-brand-400 mt-1">{icon}</div>}
        <div>
          <h3 className="text-lg font-semibold text-gray-100">{label}</h3>
          {subLabel && <p className="text-sm text-gray-400 mt-1">{subLabel}</p>}
        </div>
      </div>
      <div className="space-y-4">
        {children}
      </div>
    </div>
  );
};