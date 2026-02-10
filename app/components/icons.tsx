import React from 'react';

interface IconProps {
  size?: number;
  color?: string;
  className?: string;
}

const IconBase: React.FC<{ children: React.ReactNode; size?: number; color?: string; className?: string }> = ({ 
  children, 
  size = 24, 
  color = "currentColor", 
  className = "" 
}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    {children}
  </svg>
);

export const Icons = {
  Download: (props: IconProps) => (
    <IconBase {...props}>
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
      <polyline points="7 10 12 15 17 10"/>
      <line x1="12" x2="12" y1="15" y2="3"/>
    </IconBase>
  ),
  Eraser: (props: IconProps) => (
    <IconBase {...props}>
      <path d="m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21"/>
      <path d="M22 21H7"/>
      <path d="m5 11 9 9"/>
    </IconBase>
  ),
  Grid: (props: IconProps) => (
    <IconBase {...props}>
      <rect width="18" height="18" x="3" y="3" rx="2" ry="2"/>
      <line x1="3" x2="21" y1="9" y2="9"/>
      <line x1="3" x2="21" y1="15" y2="15"/>
      <line x1="9" x2="9" y1="3" y2="21"/>
      <line x1="15" x2="15" y1="3" y2="21"/>
    </IconBase>
  ),
  Type: (props: IconProps) => (
    <IconBase {...props}>
      <line x1="4" x2="20" y1="7" y2="7"/>
      <line x1="9" x2="15" y1="7" y2="7"/>
      <line x1="12" x2="12" y1="7" y2="21"/>
    </IconBase>
  ),
  Trash2: (props: IconProps) => (
    <IconBase {...props}>
      <path d="M3 6h18"/>
      <path d="M19 6v14c0 1-2 2-2 2H7c-1 0-2-1-2-2V6"/>
      <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>
      <line x1="10" x2="10" y1="11" y2="17"/>
      <line x1="14" x2="14" y1="11" y2="17"/>
    </IconBase>
  ),
  Maximize: (props: IconProps) => (
    <IconBase {...props}>
      <path d="M8 3H5a2 2 0 0 0-2 2v3"/>
      <path d="M21 8V5a2 2 0 0 0-2-2h-3"/>
      <path d="M3 16v3a2 2 0 0 0 2 2h3"/>
      <path d="M16 21h3a2 2 0 0 0 2-2v-3"/>
    </IconBase>
  ),
  Minus: (props: IconProps) => (
    <IconBase {...props}>
      <line x1="5" x2="19" y1="12" y2="12"/>
    </IconBase>
  ),
  Plus: (props: IconProps) => (
    <IconBase {...props}>
      <line x1="12" x2="12" y1="5" y2="19"/>
      <line x1="5" x2="19" y1="12" y2="12"/>
    </IconBase>
  ),
  Info: (props: IconProps) => (
    <IconBase {...props}>
      <circle cx="12" cy="12" r="10"/>
      <path d="M12 16v-4"/>
      <path d="M12 8h.01"/>
    </IconBase>
  ),
  Dices: (props: IconProps) => (
    <IconBase {...props}>
      <rect width="12" height="12" x="2" y="10" rx="2" ry="2"/>
      <path d="m17.92 14 3.5-3.5a2.24 2.24 0 0 0 0-3l-5-4.92a2.24 2.24 0 0 0-3 0L10 6"/>
      <path d="M6 18h.01"/>
      <path d="M10 14h.01"/>
      <path d="M15 6h.01"/>
      <path d="M18 9h.01"/>
    </IconBase>
  ),
  RefreshCw: (props: IconProps) => (
    <IconBase {...props}>
      <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/>
      <path d="M21 3v5h-5"/>
      <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/>
      <path d="M8 16H3v5"/>
    </IconBase>
  ),
  Layers: (props: IconProps) => (
    <IconBase {...props}>
      <polygon points="12 2 2 7 12 12 22 7 12 2"/>
      <polyline points="2 17 12 22 22 17"/>
      <polyline points="2 12 12 17 22 12"/>
    </IconBase>
  ),
  Sun: (props: IconProps) => (
    <IconBase {...props}>
      <circle cx="12" cy="12" r="5"/>
      <line x1="12" x2="12" y1="1" y2="3"/>
      <line x1="12" x2="12" y1="21" y2="23"/>
      <line x1="4.22" x2="5.64" y1="4.22" y2="5.64"/>
      <line x1="18.36" x2="19.78" y1="18.36" y2="19.78"/>
      <line x1="1" x2="3" y1="12" y2="12"/>
      <line x1="21" x2="23" y1="12" y2="12"/>
      <line x1="4.22" x2="5.64" y1="19.78" y2="18.36"/>
      <line x1="18.36" x2="19.78" y1="5.64" y2="4.22"/>
    </IconBase>
  ),
  Moon: (props: IconProps) => (
    <IconBase {...props}>
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>
    </IconBase>
  ),
};
