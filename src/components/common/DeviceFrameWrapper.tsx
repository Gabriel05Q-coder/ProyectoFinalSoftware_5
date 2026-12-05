import React from 'react';
import { useApp } from '../../context/AppContext';
import { Smartphone, Monitor } from 'lucide-react';

interface DeviceFrameWrapperProps {
  children: React.ReactNode;
}

export const DeviceFrameWrapper: React.FC<DeviceFrameWrapperProps> = ({ children }) => {
  const { isDeviceFrameView, setIsDeviceFrameView } = useApp();

  if (!isDeviceFrameView) {
    return <div className="min-h-screen flex flex-col">{children}</div>;
  }

  return (
    <div className="min-h-screen bg-[#2A3B2F] p-2 sm:p-6 flex flex-col items-center justify-center">
      {/* Simulation banner */}
      <div className="mb-3 px-4 py-1.5 rounded-full bg-white/10 text-white text-xs font-semibold flex items-center gap-2 backdrop-blur-md">
        <Smartphone className="w-4 h-4 text-[#A8BE83]" />
        <span>Modo Prototipo Figma (Android / iPhone)</span>
        <button
          onClick={() => setIsDeviceFrameView(false)}
          className="ml-2 px-2 py-0.5 rounded-md bg-[#527B45] text-white text-[11px] hover:bg-[#436737]"
        >
          Ver en Pantalla Completa
        </button>
      </div>

      {/* Realistic Mobile Device Mockup */}
      <div className="relative w-full max-w-[420px] h-[860px] bg-black rounded-[46px] p-3 shadow-2xl ring-1 ring-white/20">
        {/* Device Notch / Dynamic Island */}
        <div className="absolute top-5 left-1/2 -translate-x-1/2 w-32 h-4 bg-black rounded-full z-40 flex items-center justify-center">
          <div className="w-2.5 h-2.5 rounded-full bg-gray-900 border border-gray-700" />
        </div>

        {/* Screen container */}
        <div className="w-full h-full bg-[#FDFBD4] rounded-[36px] overflow-hidden overflow-y-auto flex flex-col relative select-none">
          {children}
        </div>
      </div>
    </div>
  );
};
