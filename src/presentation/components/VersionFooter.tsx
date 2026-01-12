'use client';
import React from 'react';
import { APP_VERSION } from '@/constants';

const VersionFooter: React.FC = () => (
  <div className="fixed bottom-0 left-0 w-full text-center text-xs text-gray-500 py-2 bg-white border-t border-gray-200">
    {APP_VERSION}
  </div>
);

export default VersionFooter;
