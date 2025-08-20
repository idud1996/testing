
import type React from 'react';

export type IconType = 'EngineIcon' | 'TransmissionIcon' | 'FuelIcon' | 'SeatsIcon' | 'DimensionIcon' | 'PowerIcon';

export interface Specification {
  icon: IconType;
  name: string;
  value: string;
}

export interface Car {
  id: number;
  name: string;
  tagline: string;
  price: string;
  imageUrl: string;
  specifications: Specification[];
  features: string[];
}

export interface IconProps {
  className?: string;
}
