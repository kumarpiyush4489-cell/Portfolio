import React from 'react';
import { RESUME_DATA } from '../constants';
import { Mouse, ChevronDown } from 'lucide-react';

interface OverlayProps {
  started: boolean;
  onStart: () => void;
  progress: number;
}

export const Overlay: React.FC<OverlayProps> = ({ started, onStart, progress }) => {
  return (
    <div className="absolute inset-0 pointer-events-none z-50 flex flex-col justify-between p-8">
      {/* Header */}
      <div className={`transition-opacity duration-1000 ${started ? 'opacity-100' : 'opacity-0'} flex justify-between items-start`}>
        <div>
          <h1 className="text-2xl font-bold tracking-tighter">PIYUSH KUMAR</h1>
          <p className="text-xs text-gray-400">PRODUCT & DATA</p>
        </div>
        <div className="text-right text-xs text-gray-400">
          <p>{RESUME_DATA.email}</p>
          <p>{RESUME_DATA.location}</p>
        </div>
      </div>

      {/* Start Screen */}
      {!started && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 pointer-events-auto backdrop-blur-sm transition-opacity duration-500">
          <h1 className="text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-purple-600 mb-4 tracking-tighter text-center">
            IMMERSIVE<br />PORTFOLIO
          </h1>
          <p className="text-gray-300 mb-8 max-w-md text-center">
            A 3D interactive journey through the professional experience of Piyush Kumar.
            Turn on audio for best experience.
          </p>
          <button 
            onClick={onStart}
            className="px-8 py-3 bg-white text-black font-bold tracking-widest hover:bg-orange-400 hover:text-white transition-all duration-300 transform hover:scale-105"
          >
            ENTER WORLD
          </button>
        </div>
      )}

      {/* Scroll Indicator */}
      {started && progress < 0.9 && (
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce opacity-50">
          <p className="text-xs mb-2 uppercase tracking-widest">Scroll to Drive</p>
          <Mouse size={24} />
          <ChevronDown size={16} />
        </div>
      )}
      
      {/* Progress Bar */}
      {started && (
        <div className="absolute bottom-0 left-0 w-full h-1 bg-gray-900">
            <div 
                className="h-full bg-gradient-to-r from-orange-500 to-purple-500 transition-all duration-100"
                style={{ width: `${progress * 100}%` }}
            />
        </div>
      )}
    </div>
  );
};