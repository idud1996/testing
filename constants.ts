
import type { Car } from './types';

export const SUZUKI_CARS: Car[] = [
  {
    id: 1,
    name: 'All New Ertiga Hybrid',
    tagline: 'Kebanggaan Keluarga Cerdas',
    price: 'Mulai dari Rp 273.700.000',
    imageUrl: 'https://picsum.photos/seed/ertiga/800/600',
    specifications: [
      { icon: 'EngineIcon', name: 'Tipe Mesin', value: 'K15B + Integrated Starter Generator (ISG)' },
      { icon: 'PowerIcon', name: 'Daya Maksimum', value: '104.7 PS @ 6,000 rpm' },
      { icon: 'TransmissionIcon', name: 'Transmisi', value: '5-Speed Manual / 4-Speed Automatic' },
      { icon: 'FuelIcon', name: 'Kapasitas Tangki', value: '45 Liter' },
      { icon: 'SeatsIcon', name: 'Kapasitas Penumpang', value: '7 Orang' },
      { icon: 'DimensionIcon', name: 'Dimensi (P x L x T)', value: '4,395 x 1,735 x 1,690 mm' }
    ],
    features: [
      'Suzuki Smart Hybrid Technology',
      'Engine Auto Start-Stop',
      'Guide Me Light',
      'Hill Hold Control',
      'Electronic Stability Programme (ESP®)',
      'Dual SRS Airbags'
    ]
  },
  {
    id: 2,
    name: 'Suzuki XL7 Hybrid',
    tagline: 'The New Extraordinary SUV',
    price: 'Mulai dari Rp 283.900.000',
    imageUrl: 'https://picsum.photos/seed/xl7/800/600',
    specifications: [
      { icon: 'EngineIcon', name: 'Tipe Mesin', value: 'K15B + Integrated Starter Generator (ISG)' },
      { icon: 'PowerIcon', name: 'Daya Maksimum', value: '104.7 PS @ 6,000 rpm' },
      { icon: 'TransmissionIcon', name: 'Transmisi', value: '5-Speed Manual / 4-Speed Automatic' },
      { icon: 'FuelIcon', name: 'Kapasitas Tangki', value: '45 Liter' },
      { icon: 'SeatsIcon', name: 'Kapasitas Penumpang', value: '7 Orang' },
      { icon: 'DimensionIcon', name: 'Dimensi (P x L x T)', value: '4,450 x 1,775 x 1,710 mm' }
    ],
    features: [
      'Desain Eksterior SUV yang Gagah',
      'E-Mirror Touchscreen',
      'Cruise Control',
      'Gear Shift Indicator',
      'Keyless Entry with Push Start Button',
      'Ventilated Cup Holders'
    ]
  },
  {
    id: 3,
    name: 'Suzuki Jimny 5-Door',
    tagline: 'The Legendary Off-Roader',
    price: 'Mulai dari Rp 462.000.000',
    imageUrl: 'https://picsum.photos/seed/jimny/800/600',
    specifications: [
      { icon: 'EngineIcon', name: 'Tipe Mesin', value: 'K15B' },
      { icon: 'PowerIcon', name: 'Daya Maksimum', value: '102 PS @ 6,000 rpm' },
      { icon: 'TransmissionIcon', name: 'Transmisi', value: '5-Speed Manual / 4-Speed Automatic' },
      { icon: 'FuelIcon', name: 'Kapasitas Tangki', value: '40 Liter' },
      { icon: 'SeatsIcon', name: 'Kapasitas Penumpang', value: '4 Orang' },
      { icon: 'DimensionIcon', name: 'Dimensi (P x L x T)', value: '3,965 x 1,645 x 1,720 mm' }
    ],
    features: [
      'ALLGRIP PRO (4WD)',
      'Ladder Frame Chassis',
      '3-Link Rigid Axle Suspension',
      'Hill Descent Control & Hill Hold Assist',
      '9-inch Touchscreen Head Unit',
      'Rear View Camera'
    ]
  },
  {
    id: 4,
    name: 'Grand Vitara',
    tagline: 'The Grand SUV Experience',
    price: 'Mulai dari Rp 359.400.000',
    imageUrl: 'https://picsum.photos/seed/vitara/800/600',
    specifications: [
      { icon: 'EngineIcon', name: 'Tipe Mesin', value: 'K15C + Integrated Starter Generator (ISG)' },
      { icon: 'PowerIcon', name: 'Daya Maksimum', value: '103.06 PS @ 6,000 rpm' },
      { icon: 'TransmissionIcon', name: 'Transmisi', value: '6-Speed Automatic with Paddle Shift' },
      { icon: 'FuelIcon', name: 'Kapasitas Tangki', value: '45 Liter' },
      { icon: 'SeatsIcon', name: 'Kapasitas Penumpang', value: '5 Orang' },
      { icon: 'DimensionIcon', name: 'Dimensi (P x L x T)', value: '4,345 x 1,795 x 1,645 mm' }
    ],
    features: [
      'Panoramic Sunroof',
      'Head Up Display (HUD)',
      '360 View Camera',
      'Wireless Charging',
      '6 Airbags',
      'Ambient Light'
    ]
  },
];
