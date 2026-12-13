import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { Storefront } from "@/components/store/storefront";
import { store } from "@/data/store";
import { bannerUrl } from "@/assets/media";
export const Route = createFileRoute("/")({
  validateSearch: z.object({
    q: z.string().default("").catch(""),
    category: z.string().default("Todos").catch("Todos"),
    sort: z.string().default("featured").catch("featured"),
    sale: z.boolean().default(false).catch(false),
    max: z.number().default(200).catch(200),
  }),
  head: () => ({
    meta: [
      { title: `${store.name} · Descobertas para o seu dia` },
      { name: "description", content: store.description },
      { property: "og:title", content: `${store.name} · Descobertas para o seu dia` },
      { property: "og:description", content: store.description },
      { property: "og:type", content: "website" },
      { property: "og:image", content: bannerUrl },
      { name: "twitter:image", content: bannerUrl },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: Storefront,
});
