import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "AIMILVETS",
    short_name: "AIMILVETS",
    description: "Ayurvedic animal health for pets, livestock & poultry",
    start_url: "/",
    display: "standalone",
    background_color: "#f7f4ee",
    theme_color: "#1b4d3e",
  };
}
