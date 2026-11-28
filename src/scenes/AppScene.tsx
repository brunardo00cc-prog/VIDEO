import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Backdrop, Check, lerp, useSpring, WordsUp } from "../common";
import { C } from "../theme";
import { Cup, Phone, Tap } from "./Phone";

const MENU = [
  { name: "Flat White", desc: "Doble ristretto, leche sedosa", price: 3200, color: C.coffee },
  { name: "Latte", desc: "Suave, cremoso, a tu manera", price: 3500, color: C.terracotta },
  { name: "Cold Brew", desc: "Infusión en frío 18 horas", price: 3000, color: C.espresso },
  { name: "Chai Latte", desc: "Especias + leche espumada", price: 3400, color: C.sage },
];

const money = (n: number) => "$" + Math.round(n).toLocaleString("es-AR");

export const AppScene: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = useSpring(0, 16, 1.1);
  const sheet = useSpring(84, 16);
  const oat = useSpring(112, 12);
  const shot = useSpring(128, 12);
  const sizeMove = useSpring(98, 14);
  const ordered = useSpring(168, 12);

  const price = 3500 + 400 * Math.min(1, Math.max(0, (frame - 112) / 8)) + 600 * Math.min(1, Math.max(0, (frame - 128) / 8)) + 300 * sizeMove;

  const tiltY = interpolate(enter, [0, 1], [-35, -7]) + Math.sin(frame / 40) * 2;
  const tiltX = interpolate(enter, [0, 1], [25, 5]);
  const pressLatte = frame > 62 && frame < 74 ? 0.97 : 1;
  const pressBtn = frame > 160 && frame < 170 ? 0.95 : 1;

  const caption = frame < 90 ? 0 : 1;

  return (
    <Backdrop bg={C.creamDark} blob={C.terracotta}>
      {/* título superior */}
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 130 }}>
        {caption === 0 ? (
          <WordsUp
            key="a"
            text="Elegí tu café"
            delay={6}
            style={{ fontSize: 96, fontWeight: 800, color: C.espresso }}
            highlight={["café"]}
          />
        ) : frame < 165 ? (
          <WordsUp
            key="b"
            text="Personalizalo"
            delay={90}
            style={{ fontSize: 96, fontWeight: 800, color: C.espresso }}
            highlight={["Personalizalo"]}
          />
        ) : (
          <WordsUp
            key="c"
            text="Y listo."
            delay={165}
            style={{ fontSize: 96, fontWeight: 800, color: C.espresso }}
            highlight={["listo."]}
          />
        )}
      </AbsoluteFill>

      <AbsoluteFill style={{ alignItems: "center", paddingTop: 420, perspective: 2200 }}>
        <div
          style={{
            transform: `translateY(${(1 - enter) * 900}px) rotateY(${tiltY}deg) rotateX(${tiltX}deg)`,
            transformStyle: "preserve-3d",
          }}
        >
          <Phone>
            <div style={{ padding: "100px 44px 0", color: C.espresso }}>
              <div style={{ fontSize: 30, fontWeight: 600, color: C.coffee }}>Buen día, Sofi</div>
              <div style={{ fontSize: 54, fontWeight: 800, marginTop: 4, letterSpacing: -1 }}>¿Qué tomamos hoy?</div>
              <div style={{ display: "flex", gap: 14, marginTop: 30 }}>
                {["Cafés", "Fríos", "Pastelería"].map((c, i) => (
                  <div
                    key={c}
                    style={{
                      padding: "14px 26px",
                      borderRadius: 999,
                      fontSize: 26,
                      fontWeight: 700,
                      background: i === 0 ? C.espresso : C.white,
                      color: i === 0 ? C.cream : C.espresso,
                    }}
                  >
                    {c}
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 34, display: "flex", flexDirection: "column", gap: 22 }}>
                {MENU.map((m, i) => (
                  <MenuCard key={m.name} item={m} index={i} press={i === 1 ? pressLatte : 1} active={i === 1 && frame > 66} />
                ))}
              </div>
            </div>
            <Tap x={330} y={548} progress={(frame - 60) / 18} />

            {/* panel inferior de personalización */}
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                bottom: 0,
                height: 800,
                background: C.white,
                borderRadius: "56px 56px 0 0",
                boxShadow: "0 -20px 60px rgba(0,0,0,0.15)",
                transform: `translateY(${(1 - sheet) * 820}px)`,
                padding: "26px 44px",
                color: C.espresso,
              }}
            >
              <div style={{ width: 90, height: 10, borderRadius: 5, background: "#ddd", margin: "0 auto 26px" }} />
              <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
                <Cup size={120} color={C.terracotta} />
                <div>
                  <div style={{ fontSize: 50, fontWeight: 800 }}>Latte</div>
                  <div style={{ fontSize: 26, color: C.coffee }}>Tostado medio · Huila, Colombia</div>
                </div>
              </div>

              <div style={{ fontSize: 26, fontWeight: 700, marginTop: 34, color: C.coffee, letterSpacing: 2 }}>TAMAÑO</div>
              <div style={{ position: "relative", display: "flex", marginTop: 14, background: C.cream, borderRadius: 24, padding: 8 }}>
                <div
                  style={{
                    position: "absolute",
                    top: 8,
                    bottom: 8,
                    width: "calc((100% - 16px) / 3)",
                    left: `calc(8px + ${interpolate(sizeMove, [0, 1], [1, 2])} * (100% - 16px) / 3)`,
                    background: C.espresso,
                    borderRadius: 18,
                  }}
                />
                {["Chico", "Mediano", "Grande"].map((s, i) => {
                  const on = (i === 1 && sizeMove < 0.5) || (i === 2 && sizeMove >= 0.5);
                  return (
                    <div key={s} style={{ flex: 1, textAlign: "center", padding: "18px 0", fontSize: 28, fontWeight: 700, position: "relative", color: on ? C.cream : C.espresso }}>
                      {s}
                    </div>
                  );
                })}
              </div>

              <div style={{ fontSize: 26, fontWeight: 700, marginTop: 34, color: C.coffee, letterSpacing: 2 }}>EXTRAS</div>
              <Toggle label="Leche de avena" sub="+ $400" p={oat} />
              <Toggle label="Shot extra" sub="+ $600" p={shot} />

              <div
                style={{
                  position: "absolute",
                  left: 44,
                  right: 44,
                  bottom: 50,
                  height: 116,
                  borderRadius: 32,
                  background: interpolate(ordered, [0, 1], [0, 1]) > 0.5 ? C.sage : C.terracotta,
                  color: C.white,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 16,
                  fontSize: 40,
                  fontWeight: 800,
                  transform: `scale(${pressBtn})`,
                }}
              >
                {ordered > 0.5 ? (
                  <>
                    <Check size={54} color={C.white} progress={lerp(frame, [172, 186], [0, 1])} />
                    ¡Pedido enviado!
                  </>
                ) : (
                  <>Pedir · {money(price)}</>
                )}
              </div>
              <Tap x={296} y={692} progress={(frame - 158) / 18} />
            </div>
          </Phone>
        </div>
      </AbsoluteFill>
    </Backdrop>
  );
};

const MenuCard: React.FC<{ item: (typeof MENU)[number]; index: number; press: number; active: boolean }> = ({
  item,
  index,
  press,
  active,
}) => {
  const s = useSpring(18 + index * 6, 14);
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 24,
        padding: 20,
        borderRadius: 34,
        background: C.white,
        boxShadow: active ? `0 0 0 5px ${C.terracotta}` : "0 8px 24px rgba(42,26,18,0.08)",
        transform: `translateX(${(1 - s) * 500}px) scale(${press})`,
        opacity: s,
      }}
    >
      <Cup size={110} color={item.color} />
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 36, fontWeight: 800 }}>{item.name}</div>
        <div style={{ fontSize: 24, color: C.coffee }}>{item.desc}</div>
      </div>
      <div style={{ fontSize: 32, fontWeight: 800 }}>{money(item.price)}</div>
    </div>
  );
};

const Toggle: React.FC<{ label: string; sub: string; p: number }> = ({ label, sub, p }) => (
  <div style={{ display: "flex", alignItems: "center", marginTop: 18, fontSize: 32, fontWeight: 700 }}>
    <div style={{ flex: 1 }}>
      {label} <span style={{ color: C.coffee, fontWeight: 600, fontSize: 26 }}>{sub}</span>
    </div>
    <div
      style={{
        width: 100,
        height: 56,
        borderRadius: 28,
        background: interpolate(p, [0, 1], [0, 1]) > 0.5 ? C.sage : "#E2D6C5",
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 6,
          left: 6 + 44 * p,
          width: 44,
          height: 44,
          borderRadius: 22,
          background: C.white,
          boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
        }}
      />
    </div>
  </div>
);
