
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-gray-800 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div>
            <h3 className="text-xl font-bold mb-4">DEALER SUZUKI RESMI</h3>
            <p className="text-gray-400">
              Jl. Raya Otomotif No. 123, Jakarta, Indonesia.
              <br />
              Layanan profesional dan terpercaya.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Hubungi Sales Agent</h3>
            <p className="text-gray-300">
              <span className="font-semibold">Nama:</span> Budi Santoso
            </p>
            <p className="text-gray-300">
              <span className="font-semibold">Telepon/WA:</span> <a href="tel:+6281234567890" className="hover:text-blue-400">+62 812-3456-7890</a>
            </p>
            <p className="text-gray-300">
              <span className="font-semibold">Email:</span> <a href="mailto:sales.suzuki@example.com" className="hover:text-blue-400">sales.suzuki@example.com</a>
            </p>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Jam Operasional</h3>
            <p className="text-gray-300">Senin - Jumat: 08:00 - 17:00</p>
            <p className="text-gray-300">Sabtu: 09:00 - 15:00</p>
            <p className="text-gray-300">Minggu & Hari Libur: Tutup</p>
          </div>
        </div>
        <div className="mt-10 border-t border-gray-700 pt-6 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Suzuki Dealership. All rights reserved.</p>
          <p className="mt-1">Website ini adalah properti individual sales agent, bukan website resmi Suzuki Indonesia.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
