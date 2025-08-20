
import React from 'react';
import type { IconProps } from '../../types';

const DimensionIcon: React.FC<IconProps> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 10.5a.5.5 0 11-1 0 .5.5 0 011 0zM13.5 10.5a.5.5 0 11-1 0 .5.5 0 011 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 10.5a7.5 7.5 0 1115 0 7.5 7.5 0 01-15 0z" />
    </svg>
);

export default DimensionIcon;
