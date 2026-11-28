import React from "react";
import { C } from "../theme";

export const PHONE_W = 680;
export const PHONE_H = 1380;

export const Phone: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({
  children,
  style,
}) => (
  <div
    style={{
      width: PHONE_W,
      height: PHONE_H,
      borderRadius: 96,
      background: "#1A110C",
      padding: 18,
      boxShadow: "0 60px 120px rgba(42,26,18,0.35), inset 0 0 0 3px #3a2a20",
      ...style,
    }}
  >
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        borderRadius: 80,
        background: C.cream,
        overflow: "hidden",
      }}
    >
      {children}
      {/* isla de cámara */}
      <div
        style={{
          position: "absolute",
          top: 22,
          left: "50%",
          width: 180,
          height: 46,
          marginLeft: -90,
          borderRadius: 30,
          background: "#1A110C",
        }}
      />
    </div>
  </div>
);

export const Cup: React.FC<{ size: number; color: string; foam?: string }> = ({
  size,
  color,
  foam = C.cream,
}) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <circle cx={50} cy={50} r={48} fill={color} opacity={0.18} />
    <path d="M26 40 h44 l-5 34 a8 8 0 0 1 -8 7 h-18 a8 8 0 0 1 -8 -7 z" fill={color} />
    <ellipse cx={48} cy={40} rx={22} ry={5} fill={foam} />
    <path d="M70 47 h4 a7 7 0 0 1 0 14 h-6" fill="none" stroke={color} strokeWidth={5} />
  </svg>
);

export const Tap: React.FC<{ x: number; y: number; progress: number }> = ({ x, y, progress }) => {
  if (progress <= 0 || progress >= 1) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: x - 60,
        top: y - 60,
        width: 120,
        height: 120,
        borderRadius: "50%",
        border: `6px solid ${C.terracotta}`,
        background: "rgba(226,104,60,0.25)",
        transform: `scale(${0.4 + progress * 1.1})`,
        opacity: 1 - progress,
        zIndex: 50,
      }}
    />
  );
};
