
import React from 'react';
import type { Car, IconType } from '../types';
import EngineIcon from './icons/EngineIcon';
import TransmissionIcon from './icons/TransmissionIcon';
import FuelIcon from './icons/FuelIcon';
import SeatsIcon from './icons/SeatsIcon';
import DimensionIcon from './icons/DimensionIcon';
import PowerIcon from './icons/PowerIcon';

interface CarDetailsModalProps {
  car: Car;
  onClose: () => void;
}

const iconComponents: Record<IconType, React.FC<{ className?: string }>> = {
  EngineIcon: EngineIcon,
  TransmissionIcon: TransmissionIcon,
  FuelIcon: FuelIcon,
  SeatsIcon: SeatsIcon,
  DimensionIcon: DimensionIcon,
  PowerIcon: PowerIcon,
};

const CarDetailsModal: React.FC<CarDetailsModalProps> = ({ car, onClose }) => {
  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-70 z-50 flex items-center justify-center p-4 animate-fade-in"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto flex flex-col md:flex-row relative animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-800 transition-colors z-10"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
        </button>
        
        <div className="w-full md:w-1/2 p-6 flex flex-col justify-center">
            <img src={car.imageUrl} alt={car.name} className="w-full h-auto object-cover rounded-lg shadow-md" />
            <h2 className="text-3xl font-bold text-gray-900 mt-6">{car.name}</h2>
            <p className="text-gray-500 mt-1">{car.tagline}</p>
            <p className="text-2xl font-bold text-blue-600 mt-4">{car.price}</p>
            <p className="text-sm text-gray-500 mt-1">*Harga OTR (On The Road) dapat berbeda di setiap daerah.</p>
        </div>

        <div className="w-full md:w-1/2 p-6 bg-gray-50 rounded-r-xl">
          <h3 className="text-xl font-bold text-gray-800 mb-4 border-b pb-2">Spesifikasi Utama</h3>
          <ul className="space-y-4 mb-6">
            {car.specifications.map((spec, index) => {
              const IconComponent = iconComponents[spec.icon];
              return (
                <li key={index} className="flex items-start space-x-3">
                  <span className="flex-shrink-0 bg-blue-100 text-blue-600 p-2 rounded-full">
                    {IconComponent && <IconComponent className="w-5 h-5" />}
                  </span>
                  <div>
                    <p className="font-semibold text-gray-700">{spec.name}</p>
                    <p className="text-gray-600">{spec.value}</p>
                  </div>
                </li>
              );
            })}
          </ul>

          <h3 className="text-xl font-bold text-gray-800 mb-4 border-b pb-2">Fitur Unggulan</h3>
          <ul className="space-y-2 list-disc list-inside text-gray-600">
            {car.features.map((feature, index) => (
              <li key={index}>{feature}</li>
            ))}
          </ul>
           <a href="#contact" onClick={onClose} className="mt-8 w-full block text-center bg-blue-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors duration-300 shadow-lg">
            Saya Tertarik, Hubungi Sales
          </a>
        </div>
      </div>
       <style>{`
          @keyframes fade-in {
            from { opacity: 0; }
            to { opacity: 1; }
          }
          .animate-fade-in { animation: fade-in 0.3s ease-out forwards; }
          
          @keyframes slide-up {
            from { transform: translateY(20px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
          }
          .animate-slide-up { animation: slide-up 0.4s ease-out forwards; }
      `}</style>
    </div>
  );
};

export default CarDetailsModal;
