import { ImageResponse } from "next/og";
import { profile } from "@/data/resume";

export const alt = `${profile.name} — ${profile.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "radial-gradient(circle at 80% 20%, #0e3a44 0%, #060a13 55%)",
          color: "#e7edf5",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 76,
              height: 76,
              borderRadius: 38,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "linear-gradient(135deg, #2dd4bf, #22d3ee)",
              color: "#03201c",
              fontSize: 32,
              fontWeight: 700,
            }}
          >
            {profile.initials}
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 32, fontWeight: 700 }}>{profile.name}</div>
            <div style={{ fontSize: 22, color: "#9aa8bc" }}>{profile.location}</div>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.1, maxWidth: 980 }}>
            Building Scalable Mobile Experiences with Flutter &amp; iOS
          </div>
          <div style={{ fontSize: 28, color: "#2dd4bf" }}>{profile.title}</div>
        </div>
        <div style={{ display: "flex", gap: 16, fontSize: 22, color: "#9aa8bc" }}>
          <span>{profile.yearsOfExperience} years experience</span>
          <span>·</span>
          <span>{profile.availability}</span>
        </div>
      </div>
    ),
    size,
  );
}
