/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

interface LogoProps {
  className?: string;
  variant?: 'default' | 'compact' | 'light';
  height?: number;
}

export default function Logo({ className = '', height = 38 }: LogoProps) {
  return (
    <div className={`inline-flex flex-col items-start select-none ${className}`}>
      <svg
        viewBox="0 0 320 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ height: `${height}px`, width: 'auto' }}
        className="overflow-visible"
        aria-label="Smart Soluções Elétricas"
      >
        <defs>
          {/* Crimson Red Gradient matching the brand logo */}
          <linearGradient id="logoRedGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#EE111C" />
            <stop offset="50%" stopColor="#DC2626" />
            <stop offset="100%" stopColor="#B91C1C" />
          </linearGradient>

          {/* Red Glow filter for hover/brand depth */}
          <filter id="redGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* 'SMART' - Custom Stylized Geometric Path Lettering */}
        <g fill="url(#logoRedGrad)">
          {/* S */}
          <path d="M 0 10 H 42 V 22 H 14 V 28 H 42 V 52 H 0 V 40 H 28 V 34 H 0 Z" />
          
          {/* M */}
          <path d="M 48 10 H 62 L 72 32 L 82 10 H 96 V 52 H 83 V 26 L 75 42 H 69 L 61 26 V 52 H 48 Z" />
          
          {/* A (Angular arrow apex top) */}
          <path d="M 118 10 L 134 10 L 148 52 H 133 L 126 31 H 112 L 112 52 H 100 Z M 119 21 L 114 31 H 125 Z" />
          
          {/* R */}
          <path d="M 154 10 H 182 C 193 10 198 16 198 25 C 198 32 192 36 183 37 L 199 52 H 183 L 170 38 H 168 V 52 H 154 Z M 168 20 V 28 H 180 C 183 28 185 26 185 24 C 185 22 183 20 180 20 Z" />
          
          {/* T */}
          <path d="M 203 10 H 244 V 22 H 231 V 52 H 216 V 22 H 203 Z" />
        </g>

        {/* Subtitle: 'SOLUÇÕES ELÉTRICAS' */}
        <text
          x="2"
          y="71"
          fill="#FFFFFF"
          fontSize="14.5"
          fontWeight="700"
          fontFamily="system-ui, -apple-system, sans-serif"
          letterSpacing="0.44em"
        >
          SOLUÇÕES ELÉTRICAS
        </text>
      </svg>
    </div>
  );
}
