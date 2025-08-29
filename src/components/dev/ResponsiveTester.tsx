'use client';

import React, { useState, useEffect } from 'react';
import { getResponsiveInfo, RESPONSIVE_BREAKPOINTS } from '@/utils';

export function ResponsiveTester() {
  const [info, setInfo] = useState(getResponsiveInfo());
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setInfo(getResponsiveInfo());
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Only show in development
  if (process.env.NODE_ENV !== 'development') {
    return null;
  }

  return (
    <>
      {/* Toggle Button */}
      <button
        onClick={() => setIsVisible(!isVisible)}
        className="fixed bottom-4 right-4 z-50 bg-coffee-500 text-white p-3 rounded-full shadow-lg hover:bg-coffee-600 transition-colors"
        title="Toggle Responsive Tester"
      >
        📱
      </button>

      {/* Tester Panel */}
      {isVisible && (
        <div className="fixed bottom-20 right-4 z-50 bg-white border border-coffee-200 rounded-lg shadow-xl p-4 max-w-sm">
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-semibold text-coffee-800">Responsive Tester</h3>
            <button
              onClick={() => setIsVisible(false)}
              className="text-coffee-400 hover:text-coffee-600"
            >
              ✕
            </button>
          </div>

          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-warm-600">Breakpoint:</span>
              <span className="font-medium text-coffee-700">{info.breakpoint}</span>
            </div>
            
            <div className="flex justify-between">
              <span className="text-warm-600">Device:</span>
              <span className="font-medium text-coffee-700">
                {info.isMobile ? 'Mobile' : info.isTablet ? 'Tablet' : 'Desktop'}
              </span>
            </div>
            
            <div className="flex justify-between">
              <span className="text-warm-600">Touch:</span>
              <span className={`font-medium ${info.isTouch ? 'text-green-600' : 'text-red-600'}`}>
                {info.isTouch ? 'Yes' : 'No'}
              </span>
            </div>
            
            <div className="flex justify-between">
              <span className="text-warm-600">H-Scroll:</span>
              <span className={`font-medium ${info.hasHorizontalScroll ? 'text-red-600' : 'text-green-600'}`}>
                {info.hasHorizontalScroll ? 'Yes' : 'No'}
              </span>
            </div>
            
            <div className="flex justify-between">
              <span className="text-warm-600">Touch Targets:</span>
              <span className={`font-medium ${info.touchTargetIssues.length === 0 ? 'text-green-600' : 'text-red-600'}`}>
                {info.touchTargetIssues.length === 0 ? 'OK' : `${info.touchTargetIssues.length} issues`}
              </span>
            </div>
          </div>

          <div className="mt-3 pt-3 border-t border-coffee-100">
            <h4 className="font-medium text-coffee-800 mb-2">Test Breakpoints:</h4>
            <div className="grid grid-cols-2 gap-2">
              {RESPONSIVE_BREAKPOINTS.slice(0, 6).map((bp) => (
                <button
                  key={bp.name}
                  onClick={() => {
                    // This would typically resize the viewport in a testing environment
                    console.log(`Test ${bp.name}: ${bp.width}x${bp.height}`);
                  }}
                  className="text-xs bg-coffee-50 text-coffee-700 px-2 py-1 rounded hover:bg-coffee-100 transition-colors"
                >
                  {bp.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
