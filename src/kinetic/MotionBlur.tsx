import React, { useId } from "react";

/**
 * Desenfoque de movimiento direccional con <feGaussianBlur>.
 * vx / vy: velocidad en px por frame; el desvío crece con la velocidad.
 * stretch: estiramiento extra en el eje del movimiento (efecto "smear").
 */
export const MotionBlur: React.FC<{
  vx?: number;
  vy?: number;
  k?: number;
  max?: number;
  stretch?: boolean;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({ vx = 0, vy = 0, k = 0.35, max = 60, stretch = true, style, children }) => {
  const raw = useId();
  const id = "mb" + raw.replace(/[^a-zA-Z0-9]/g, "");
  const bx = Math.min(max, Math.abs(vx) * k);
  const by = Math.min(max, Math.abs(vy) * k);
  const active = bx > 0.2 || by > 0.2;
  const sx = stretch ? 1 + Math.min(0.35, Math.abs(vx) / 400) : 1;
  const sy = stretch ? 1 + Math.min(0.35, Math.abs(vy) / 400) : 1;
  return (
    <>
      {active ? (
        <svg width={0} height={0} style={{ position: "absolute" }}>
          <defs>
            <filter id={id} x="-50%" y="-50%" width="200%" height="200%" colorInterpolationFilters="sRGB">
              <feGaussianBlur stdDeviation={`${bx.toFixed(2)} ${by.toFixed(2)}`} />
            </filter>
          </defs>
        </svg>
      ) : null}
      <div style={{ ...style, filter: active ? `url(#${id})` : style?.filter, transform: `${style?.transform ?? ""} scale(${sx}, ${sy})` }}>
        {children}
      </div>
    </>
  );
};
