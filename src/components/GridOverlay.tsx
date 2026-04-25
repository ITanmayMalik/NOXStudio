import React from 'react';

export default function GridOverlay() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* 12 Column Grid Overlay */}
      <div className="max-w-[1440px] mx-auto h-full px-6 md:px-10 grid grid-cols-4 md:grid-cols-12 opacity-[0.03]">
        {[...Array(12)].map((_, i) => (
          <div key={i} className="border-r border-studio-text h-full first:border-l" />
        ))}
      </div>
      
      
      {/* Structural Decorative Lines */}
      <div className="absolute inset-y-0 left-0 w-[1px] bg-studio-line/20 ml-[20px] hidden lg:block" />
      <div className="absolute inset-y-0 right-0 w-[1px] bg-studio-line/20 mr-[20px] hidden lg:block" />
    </div>
  );
}
