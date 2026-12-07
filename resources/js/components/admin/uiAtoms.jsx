import React from 'react';

export const Pill = ({ children, variant = 'info' }) => {
  const styles = {
    info: 'bg-blue-100 text-blue-800',
    success: 'bg-green-100 text-green-800',
    warning: 'bg-amber-100 text-amber-800',
    danger: 'bg-red-100 text-red-800',
  };
  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${styles[variant] || styles.info}`}>
      {children}
    </span>
  );
};

export const Card = ({ children, className = '' }) => (
  <div className={`bg-white rounded-xl border border-slate-200 shadow-sm p-5 ${className}`}>
    {children}
  </div>
);

export const Button = ({ children, variant = 'primary', onClick, className = '' }) => {
  const styles = {
    primary: 'bg-green-600 hover:bg-green-700 text-white',
    secondary: 'bg-slate-100 hover:bg-slate-200 text-slate-700',
    danger: 'bg-red-600 hover:bg-red-700 text-white',
  };
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${styles[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

export const Modal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-xl max-h-[90vh] overflow-y-auto scrollbar-thin">
        <div className="flex justify-between items-center pb-4 border-b border-slate-100 mb-4">
          <h3 className="text-lg font-bold text-slate-800">{title}</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 font-bold text-xl">✕</button>
        </div>
        {children}
      </div>
    </div>
  );
};

export const StatCard = ({ title, value, change }) => (
  <Card>
    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{title}</p>
    <div className="mt-2 flex items-baseline justify-between">
      <span className="text-2xl font-extrabold text-slate-800">{value}</span>
      {change && <span className="text-xs text-green-600 font-medium">{change}</span>}
    </div>
  </Card>
);

export const Bars = ({ data }) => (
  <div className="flex items-end gap-2 h-32 pt-4">
    {data.map((item, idx) => (
      <div key={idx} className="flex-1 flex flex-col items-center gap-1">
        <div
          className="w-full bg-green-500 rounded-t transition-all hover:bg-green-600"
          style={{ height: `${item.val}%` }}
        />
        <span className="text-[10px] text-slate-400">{item.day}</span>
      </div>
    ))}
  </div>
);

export const Progress = ({ value, max = 100, color = 'bg-green-600' }) => {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));
  return (
    <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
      <div className={`h-2.5 rounded-full ${color}`} style={{ width: `${percentage}%` }} />
    </div>
  );
};

export const SectionHeader = ({ title, subtitle }) => (
  <div className="mb-6">
    <h1 className="text-2xl font-bold text-slate-800">{title}</h1>
    {subtitle && <p className="text-sm text-slate-500 mt-1">{subtitle}</p>}
  </div>
);