import { ImageResponse } from "next/og";

export const alt = "Injamam ul Haque — Computer Science Teacher, AI Engineer & Researcher";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  const dots = ["#2563EB", "#0F766E", "#6366F1", "#0891B2", "#F59E0B", "#10B981"];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#141d2e",
          backgroundImage:
            "radial-gradient(circle at 82% 24%, rgba(37,99,235,0.28), transparent 42%), radial-gradient(circle at 18% 85%, rgba(16,185,129,0.18), transparent 40%), linear-gradient(rgba(148,163,184,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.08) 1px, transparent 1px)",
          backgroundSize: "100% 100%, 100% 100%, 48px 48px, 48px 48px",
          padding: "64px 72px",
          color: "#f8fafc",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top bar */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            {dots.map((color) => (
              <div
                key={color}
                style={{
                  width: "12px",
                  height: "12px",
                  borderRadius: "9999px",
                  backgroundColor: color,
                }}
              />
            ))}
          </div>
          <div style={{ fontSize: "22px", color: "#94a3b8", letterSpacing: "0.02em" }}>
            injamamhaque.com
          </div>
        </div>

        {/* Main headline */}
        <div style={{ display: "flex", flexDirection: "column", maxWidth: "960px" }}>
          <div style={{ fontSize: "74px", fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1.05 }}>
            Injamam ul Haque
          </div>
          <div
            style={{
              marginTop: "20px",
              fontSize: "34px",
              fontWeight: 500,
              color: "#cbd5e1",
              lineHeight: 1.3,
            }}
          >
            I teach computer science and build software and AI tools.
          </div>
        </div>

        {/* Footer metadata */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(148,163,184,0.22)",
            paddingTop: "24px",
            fontSize: "21px",
            color: "#94a3b8",
          }}
        >
          <span>BSc Computer Science · IEEE Access Author · Founder of ILI</span>
          <span style={{ color: "#60a5fa", fontWeight: 600 }}>Interactive 3D Portfolio</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
