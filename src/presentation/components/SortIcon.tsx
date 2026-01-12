'use client';
import React from 'react';

interface SortIconProps {
  active: boolean;
  asc: boolean;
}

const SortIcon: React.FC<SortIconProps> = ({ active, asc }) => {
  return <span className="sort-icon">{active ? (asc ? '▲' : '▼') : '▼'}</span>;
};

export default SortIcon;
