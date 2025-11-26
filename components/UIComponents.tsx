import React from 'react';
import { Target, Cpu, Activity, Shield, Zap } from 'lucide-react';

export const Button: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'danger' }> = ({ 
  className = '', 
  variant = 'primary', 
  children, 
  ...props 
}) => {
  const baseStyle = "font-orbitron font-bold py-3 px-6 rounded-sm transition-all duration-300 transform active:scale-95 border-b-4";
  const variants = {
    primary: "bg-cyan-600 hover:bg-cyan-500 border-cyan-800 text-white shadow-[0_0_15px_rgba(8,145,178,0.5)]",
    secondary: "bg-slate-700 hover:bg-slate-600 border-slate-900 text-slate-200",
    danger: "bg-rose-600 hover:bg-rose-500 border-rose-800 text-white shadow-[0_0_15px_rgba(225,29,72,0.5)]",
  };

  return (
    <button className={`${baseStyle} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

export const Panel: React.FC<{ children: React.ReactNode; className?: string; title?: string }> = ({ children, className = '', title }) => (
  <div className={`relative bg-slate-900/80 border border-slate-700 p-6 backdrop-blur-sm ${className}`}>
    {/* Decorative Corners */}
    <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-cyan-500"></div>
    <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-cyan-500"></div>
    <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-cyan-500"></div>
    <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-cyan-500"></div>
    
    {title && (
      <h3 className="text-cyan-400 text-xl font-bold mb-4 uppercase tracking-wider flex items-center gap-2">
        <Activity size={20} /> {title}
      </h3>
    )}
    {children}
  </div>
);

export const ProgressBar: React.FC<{ progress: number }> = ({ progress }) => (
  <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden border border-slate-700">
    <div 
      className="h-full bg-gradient-to-r from-cyan-500 to-fuchsia-500 transition-all duration-500 ease-out"
      style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
    />
  </div>
);

export const TypewriterText: React.FC<{ text: string; speed?: number; onComplete?: () => void }> = ({ text, speed = 30, onComplete }) => {
  const [displayed, setDisplayed] = React.useState('');
  
  React.useEffect(() => {
    let index = 0;
    setDisplayed('');
    const interval = setInterval(() => {
      setDisplayed((prev) => prev + text.charAt(index));
      index++;
      if (index >= text.length) {
        clearInterval(interval);
        if (onComplete) onComplete();
      }
    }, speed);
    return () => clearInterval(interval);
  }, [text, speed]);

  return <p className="leading-relaxed">{displayed}<span className="animate-pulse text-cyan-400">_</span></p>;
};