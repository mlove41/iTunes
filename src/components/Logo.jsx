import React from 'react';

export default function Logo() {
    return (
        <img
            src="/logo.png"
            alt="Logo"
            width="40"
            height="40"
            className="app-logo"
            style={{ borderRadius: '10px' }}
        />
    );
}
