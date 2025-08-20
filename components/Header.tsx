
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <svg className="h-8 w-auto text-blue-600" viewBox="0 0 512 512" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
            <path d="M464 128h-96v-32c0-17.67-14.33-32-32-32h-128c-17.67 0-32 14.33-32 32v32h-96c-35.35 0-64 28.65-64 64v192c0 35.35 28.65 64 64 64h448c35.35 0 64-28.65 64-64v-192c0-35.35-28.65-64-64-64zM240 96h32v32h-32v-32zM496 384c0 17.64-14.36 32-32 32h-448c-17.64 0-32-14.36-32-32v-192c0-17.64 14.36-32 32-32h96v32c0 17.67 14.33 32 32 32h128c17.67 0 32-14.33 32-32v-32h96c17.64 0 32 14.36 32 32v192z"></path>
          </svg>
          <span className="text-xl font-bold text-gray-800">DEALER SUZUKI RESMI</span>
        </div>
        <nav className="hidden md:flex items-center space-x-6">
          <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors duration-300">Beranda</a>
          <a href="#models" className="text-gray-600 hover:text-blue-600 transition-colors duration-300">Model Mobil</a>
          <a href="#contact" className="text-gray-600 hover:text-blue-600 transition-colors duration-300">Kontak</a>
        </nav>
        <a href="#contact" className="hidden md:inline-block bg-blue-600 text-white font-semibold px-5 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-300 shadow-sm">
          Hubungi Sales
        </a>
      </div>
    </header>
  );
};

export default Header;
