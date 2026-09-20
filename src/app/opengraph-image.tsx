import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const runtime = "edge";
export const alt = site.practice.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          backgroundColor: "#FBF8F3",
          color: "#23282B",
        }}
      >
        <div
          style={{
            fontSize: 22,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#656D73",
          }}
        >
          {site.practice.professionalEyebrow}
        </div>
        <div
          style={{
            marginTop: 24,
            fontSize: 64,
            lineHeight: 1.1,
            fontFamily: "Georgia, serif",
            maxWidth: 900,
          }}
        >
          {site.practice.name}
        </div>
        <div style={{ marginTop: 20, fontSize: 28, fontStyle: "italic" }}>
          {site.practice.tagline}
        </div>
      </div>
    ),
    { ...size },
  );
}
