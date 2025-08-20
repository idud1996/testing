
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section 
      className="relative bg-cover bg-center text-white py-24 sm:py-32" 
      style={{ backgroundImage: "url('https://picsum.photos/seed/suzuki-hero/1920/1080')" }}
    >
      <div className="absolute inset-0 bg-black opacity-50"></div>
      <div className="container mx-auto px-4 relative z-10 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-4 leading-tight drop-shadow-lg">
          Miliki Mobil Suzuki Impian Anda
        </h1>
        <p className="text-lg md:text-xl max-w-3xl mx-auto mb-8 drop-shadow-md">
          Dapatkan penawaran terbaik, promo menarik, dan layanan profesional untuk setiap pembelian mobil Suzuki.
        </p>
        <a 
          href="#models" 
          className="bg-blue-600 text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
        >
          Lihat Pilihan Mobil
        </a>
      </div>
    </section>
  );
};

export default Hero;
