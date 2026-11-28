import React from "react";

// Ícono minimalista (vaso genérico; NO reproduce el logo de la sirena)
export const CupMark: React.FC<{ size: number; color?: string; sleeve?: string }> = ({ size, color = "#FFFFFF", sleeve = "#00704A" }) => (
  <svg width={size} height={size * 1.2} viewBox="0 0 200 240">
    <rect x={40} y={20} width={120} height={18} rx={7} fill={color} />
    <rect x={50} y={8} width={100} height={14} rx={6} fill={color} opacity={0.85} />
    <path d="M46 40 L154 40 L139 226 Q138 234 130 234 L70 234 Q62 234 61 226 Z" fill={color} />
    <path d="M52 96 L148 96 L142 164 L58 164 Z" fill={sleeve} />
    <circle cx={100} cy={130} r={21} fill="none" stroke={color} strokeWidth={5} />
    <path d="M92 122 h16 v12 a8 8 0 0 1 -16 0 z" fill={color} />
  </svg>
);
