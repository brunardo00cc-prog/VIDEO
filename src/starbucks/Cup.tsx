import React from "react";
import { G } from "./theme";

// Vaso genérico (NO es el logo de la sirena)
export const CupIcon: React.FC<{
  size: number;
  steam?: number; // 0..1 progreso del vapor
  name?: string;
  nameProgress?: number;
  handFamily?: string;
  sleeve?: string;
  t?: number;
}> = ({ size, steam = 1, name, nameProgress = 1, handFamily, sleeve = G.green, t = 0 }) => {
  const s = (d: string, i: number) => (
    <path
      key={i}
      d={d}
      fill="none"
      stroke={G.white}
      strokeWidth={5}
      strokeLinecap="round"
      pathLength={1}
      strokeDasharray={1}
      strokeDashoffset={1 - steam}
      opacity={0.85}
      transform={`translate(${Math.sin(t / 12 + i) * 2} 0)`}
    />
  );
  return (
    <svg width={size} height={size * 1.25} viewBox="0 0 200 250">
      <defs>
        <linearGradient id="cupBody" x1="0" x2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.7" stopColor="#F4F2EE" />
          <stop offset="1" stopColor="#DAD6CE" />
        </linearGradient>
        <linearGradient id="cupSleeve" x1="0" x2="1">
          <stop offset="0" stopColor={sleeve} />
          <stop offset="1" stopColor={G.house} />
        </linearGradient>
        <clipPath id="nameClip">
          <rect x={52} y={150} width={96 * nameProgress} height={50} />
        </clipPath>
      </defs>
      {s("M80 40 C70 25 90 18 80 4", 0)}
      {s("M100 44 C90 28 110 20 100 2", 1)}
      {s("M120 40 C110 25 130 18 120 4", 2)}
      {/* tapa */}
      <rect x={40} y={52} width={120} height={16} rx={6} fill={G.white} />
      <rect x={48} y={44} width={104} height={12} rx={5} fill="#ECEAE5" />
      {/* cuerpo */}
      <path d="M46 68 L154 68 L140 240 Q139 246 133 246 L67 246 Q61 246 60 240 Z" fill="url(#cupBody)" />
      {/* faja */}
      <path d="M53 112 L147 112 L142 172 L58 172 Z" fill="url(#cupSleeve)" />
      <circle cx={100} cy={142} r={19} fill="none" stroke={G.white} strokeWidth={4} />
      <path d="M93 136 h14 v10 a7 7 0 0 1 -14 0 z" fill={G.white} />
      <path d="M107 139 a4 4 0 0 1 0 6" stroke={G.white} strokeWidth={2.5} fill="none" />
      {name ? (
        <text
          x={100}
          y={198}
          textAnchor="middle"
          fontFamily={handFamily}
          fontWeight={700}
          fontSize={40}
          fill={G.house}
          clipPath="url(#nameClip)"
          transform="rotate(-6 100 190)"
        >
          {name}
        </text>
      ) : null}
    </svg>
  );
};
