import React from 'react';

export default function Logo() {
    return (
        <svg
            width="40"
            height="40"
            viewBox="0 0 40 40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="app-logo-svg"
        >
            <defs>
                <linearGradient id="bg-grad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#2a0a3d" />
                    <stop offset="1" stopColor="#0f0214" />
                </linearGradient>
                <linearGradient id="ring-glow" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#ff00cc" />
                    <stop offset="1" stopColor="#3300ff" />
                </linearGradient>
                <filter id="glow-component" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                    <feMerge>
                        <feMergeNode in="coloredBlur" />
                        <feMergeNode in="SourceGraphic" />
                    </feMerge>
                </filter>
            </defs>
            <rect width="40" height="40" rx="10" fill="url(#bg-grad)" />
            <circle cx="20" cy="20" r="12" stroke="url(#ring-glow)" strokeWidth="3" fill="none" filter="url(#glow-component)" opacity="0.8" />
            <circle cx="20" cy="20" r="7" stroke="url(#ring-glow)" strokeWidth="1" fill="none" opacity="0.5" />
            <path d="M18 15 L25 20 L18 25 Z" fill="#fff" filter="url(#glow-component)" />
        </svg>
    );
}
