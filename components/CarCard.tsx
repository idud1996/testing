
import React from 'react';
import type { Car } from '../types';

interface CarCardProps {
  car: Car;
  onSelect: (car: Car) => void;
}

const CarCard: React.FC<CarCardProps> = ({ car, onSelect }) => {
  return (
    <div 
      className="bg-white rounded-lg shadow-lg overflow-hidden group cursor-pointer transition-all duration-300 hover:shadow-2xl hover:-translate-y-2"
      onClick={() => onSelect(car)}
    >
      <div className="overflow-hidden">
        <img 
          src={car.imageUrl} 
          alt={car.name} 
          className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
        />
      </div>
      <div className="p-6">
        <h3 className="text-2xl font-bold text-gray-900 mb-1">{car.name}</h3>
        <p className="text-gray-500 mb-4">{car.tagline}</p>
        <p className="text-xl font-semibold text-blue-600 mb-4">{car.price}</p>
        <button className="w-full bg-gray-800 text-white font-semibold py-3 rounded-lg hover:bg-gray-900 transition-colors duration-300">
          Lihat Detail Spesifikasi
        </button>
      </div>
    </div>
  );
};

export default CarCard;
