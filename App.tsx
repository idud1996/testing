
import React, { useState } from 'react';
import { SUZUKI_CARS } from './constants';
import type { Car } from './types';
import Header from './components/Header';
import Hero from './components/Hero';
import CarCard from './components/CarCard';
import CarDetailsModal from './components/CarDetailsModal';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);

  const handleSelectCar = (car: Car) => {
    setSelectedCar(car);
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
  };

  const handleCloseModal = () => {
    setSelectedCar(null);
    document.body.style.overflow = 'auto'; // Restore scrolling
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-gray-800">
      <Header />
      <main className="flex-grow">
        <Hero />
        <section id="models" className="py-16 sm:py-20 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4 text-gray-900">
              Pilihan Mobil Suzuki
            </h2>
            <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">
              Temukan mobil Suzuki yang paling sesuai dengan gaya hidup dan kebutuhan Anda. Kualitas, performa, dan efisiensi terbaik di kelasnya.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {SUZUKI_CARS.map((car) => (
                <CarCard key={car.id} car={car} onSelect={handleSelectCar} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      {selectedCar && (
        <CarDetailsModal car={selectedCar} onClose={handleCloseModal} />
      )}
    </div>
  );
};

export default App;
