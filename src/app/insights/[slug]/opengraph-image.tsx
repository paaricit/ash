import { ImageResponse } from "next/og";
import { getInsight } from "@/lib/mdx";
import { site } from "@/content/site";

export const runtime = "nodejs";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getInsight(slug, true);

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
            fontSize: 20,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#656D73",
          }}
        >
          {site.practice.name}
        </div>
        <div
          style={{
            marginTop: 28,
            fontSize: 56,
            lineHeight: 1.15,
            fontFamily: "Georgia, serif",
            maxWidth: 980,
          }}
        >
          {post?.title ?? site.practice.name}
        </div>
      </div>
    ),
    { ...size },
  );
}
