"use client";

import React from "react";

interface CardTiltProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  onClick?: () => void;
}

/**
 * CardTilt: Clean container wrapper.
 * Replaces gimmicky 3D physics with smooth, accessible CSS transitions.
 */
export const CardTilt = ({
  children,
  className = "",
  onClick,
}: CardTiltProps) => {
  return (
    <div
      onClick={onClick}
      className={`transition-all duration-200 ${className}`}
    >
      {children}
    </div>
  );
};
