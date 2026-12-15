import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Insuro — Insurance, by default.",
    short_name: "Insuro",
    description:
      "AI insurance copilot for Bharat. Policy X-ray, Real Cover Value, Claim Helper & Claim Advocate.",
    start_url: "/",
    display: "standalone",
    background_color: "#0A0F2C",
    theme_color: "#4B5BFF",
    icons: [
      {
        src: "/3d/shield.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
