"use client";

import React from 'react';
import { ChevronRight, Briefcase } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function ServicesPage() {
  return (
    <div className="max-w-[1600px] mx-auto min-h-screen pb-10">
      
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-1">Services</h1>
        <div className="text-sm text-gray-500 flex items-center gap-2">
          <span>Dashboard</span>
          <ChevronRight size={14} className="text-gray-400" />
          <span className="text-blue-600 font-medium">Services</span>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-12 flex flex-col items-center justify-center min-h-100 text-center">
        <div className="w-16 h-16 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center mb-4">
          <Briefcase size={32} />
        </div>
        <h2 className="text-xl font-bold text-gray-900 mb-2">Services Management Coming Soon</h2>
        <p className="text-gray-500 max-w-md mb-6">
          This module is currently under development. Soon you will be able to manage your service catalog, configure pricing, and define tax slabs directly from here.
        </p>
        <Button className="bg-blue-600 hover:bg-blue-700">
          Return to Dashboard
        </Button>
      </div>

    </div>
  );
}
