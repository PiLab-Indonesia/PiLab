import React from 'react';
import { Cpu } from 'lucide-react';

interface LogoProps {
  size?: number;
  className?: string;
}

const Logo: React.FC<LogoProps> = ({ size = 32, className = '' }) => {
  return (
    <div className={`relative ${className}`}>
      <div 
        className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg p-2 shadow-lg"
        style={{ width: size, height: size }}
      >
        <Cpu 
          size={size * 0.6} 
          className="text-white mx-auto" 
          strokeWidth={2.5}
        />
      </div>
      <div 
        className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-white"
        style={{ width: size * 0.25, height: size * 0.25 }}
      />
    </div>
  );
};

export default Logo;