// Responsive testing utilities for the coffee shop website

export interface ResponsiveBreakpoint {
  name: string;
  width: number;
  height: number;
  orientation: 'portrait' | 'landscape';
}

export const RESPONSIVE_BREAKPOINTS: ResponsiveBreakpoint[] = [
  // Mobile devices
  { name: 'iPhone SE', width: 375, height: 667, orientation: 'portrait' },
  { name: 'iPhone 12 Pro', width: 390, height: 844, orientation: 'portrait' },
  { name: 'iPhone 12 Pro Max', width: 428, height: 926, orientation: 'portrait' },
  
  // Small tablets
  { name: 'iPad Mini', width: 768, height: 1024, orientation: 'portrait' },
  { name: 'iPad Air', width: 820, height: 1180, orientation: 'portrait' },
  
  // Large tablets
  { name: 'iPad Pro 11"', width: 834, height: 1194, orientation: 'portrait' },
  { name: 'iPad Pro 12.9"', width: 1024, height: 1366, orientation: 'portrait' },
  
  // Desktop
  { name: 'Desktop Small', width: 1280, height: 720, orientation: 'landscape' },
  { name: 'Desktop Medium', width: 1440, height: 900, orientation: 'landscape' },
  { name: 'Desktop Large', width: 1920, height: 1080, orientation: 'landscape' },
];

export function getCurrentBreakpoint(): string {
  if (typeof window === 'undefined') return 'unknown';
  
  const width = window.innerWidth;
  
  if (width < 640) return 'mobile';
  if (width < 768) return 'small-mobile';
  if (width < 1024) return 'tablet';
  if (width < 1280) return 'small-desktop';
  if (width < 1440) return 'medium-desktop';
  return 'large-desktop';
}

export function isMobile(): boolean {
  if (typeof window === 'undefined') return false;
  return window.innerWidth < 768;
}

export function isTablet(): boolean {
  if (typeof window === 'undefined') return false;
  const width = window.innerWidth;
  return width >= 768 && width < 1024;
}

export function isDesktop(): boolean {
  if (typeof window === 'undefined') return false;
  return window.innerWidth >= 1024;
}

export function isTouchDevice(): boolean {
  if (typeof window === 'undefined') return false;
  return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
}

export function validateTouchTargets(): string[] {
  const issues: string[] = [];
  
  if (typeof document === 'undefined') return issues;
  
  // Check all buttons and interactive elements
  const interactiveElements = document.querySelectorAll('button, a, input, select, textarea, [role="button"]');
  
  interactiveElements.forEach((element, index) => {
    const rect = element.getBoundingClientRect();
    const minSize = 44; // Minimum touch target size in pixels
    
    if (rect.width < minSize || rect.height < minSize) {
      issues.push(`Element ${index} (${element.tagName}) is too small: ${rect.width}x${rect.height}px`);
    }
  });
  
  return issues;
}

export function checkHorizontalScroll(): boolean {
  if (typeof document === 'undefined') return false;
  
  const body = document.body;
  const html = document.documentElement;
  
  return body.scrollWidth > html.clientWidth || html.scrollWidth > html.clientWidth;
}

export function getResponsiveInfo(): {
  breakpoint: string;
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  isTouch: boolean;
  hasHorizontalScroll: boolean;
  touchTargetIssues: string[];
} {
  return {
    breakpoint: getCurrentBreakpoint(),
    isMobile: isMobile(),
    isTablet: isTablet(),
    isDesktop: isDesktop(),
    isTouch: isTouchDevice(),
    hasHorizontalScroll: checkHorizontalScroll(),
    touchTargetIssues: validateTouchTargets(),
  };
}

// Console logging for development
export function logResponsiveInfo(): void {
  if (typeof window === 'undefined') return;
  
  const info = getResponsiveInfo();
  console.group('📱 Responsive Design Info');
  console.log('Current Breakpoint:', info.breakpoint);
  console.log('Device Type:', {
    Mobile: info.isMobile,
    Tablet: info.isTablet,
    Desktop: info.isDesktop,
    Touch: info.isTouch,
  });
  console.log('Horizontal Scroll:', info.hasHorizontalScroll);
  
  if (info.touchTargetIssues.length > 0) {
    console.warn('Touch Target Issues:', info.touchTargetIssues);
  } else {
    console.log('✅ All touch targets are properly sized');
  }
  
  console.groupEnd();
}

// Auto-log on page load in development
if (typeof window !== 'undefined' && process.env.NODE_ENV === 'development') {
  window.addEventListener('load', () => {
    setTimeout(logResponsiveInfo, 1000); // Delay to ensure all elements are rendered
  });
  
  // Log on resize
  window.addEventListener('resize', () => {
    setTimeout(logResponsiveInfo, 100);
  });
}
