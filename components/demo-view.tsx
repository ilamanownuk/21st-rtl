"use client";

import dynamic from "next/dynamic";
import type { ComponentType } from "react";

// Demos render client-only: several read window/WebGL/matchMedia on mount and
// they only ever run inside the preview iframe.
const DEMOS: Record<string, ComponentType> = {
  "3d-carousel": dynamic(() => import("@/components/demos/3d-carousel"), { ssr: false }),
  "agentic-factory": dynamic(() => import("@/components/demos/agentic-factory"), { ssr: false }),
  "bank-card": dynamic(() => import("@/components/demos/bank-card"), { ssr: false }),
  "bento-gallery": dynamic(() => import("@/components/demos/bento-gallery"), { ssr: false }),
  "cabin-to-sky-scroll": dynamic(() => import("@/components/demos/cabin-to-sky-scroll"), { ssr: false }),
  "card-deck-carousel": dynamic(() => import("@/components/demos/card-deck-carousel"), { ssr: false }),
  "card-image-carousel": dynamic(() => import("@/components/demos/card-image-carousel"), { ssr: false }),
  "card-stack-slider": dynamic(() => import("@/components/demos/card-stack-slider"), { ssr: false }),
  "carousel-of-cards-flex-col": dynamic(() => import("@/components/demos/carousel-of-cards-flex-col"), { ssr: false }),
  "circular-navigation-menu": dynamic(() => import("@/components/demos/circular-navigation-menu"), { ssr: false }),
  "dish-orbit-carousel-food": dynamic(() => import("@/components/demos/dish-orbit-carousel-food"), { ssr: false }),
  "fisometric-lift-carousel": dynamic(() => import("@/components/demos/fisometric-lift-carousel"), { ssr: false }),
  "glassmorphism-folder": dynamic(() => import("@/components/demos/glassmorphism-folder"), { ssr: false }),
  "image-upload-cropper": dynamic(() => import("@/components/demos/image-upload-cropper"), { ssr: false }),
  "panoramid-spread-hero": dynamic(() => import("@/components/demos/panoramid-spread-hero"), { ssr: false }),
  "polaroid-image-carousel": dynamic(() => import("@/components/demos/polaroid-image-carousel"), { ssr: false }),
  "product-rail-gallery-fashion-store": dynamic(() => import("@/components/demos/product-rail-gallery-fashion-store"), { ssr: false }),
  "receiper-printer": dynamic(() => import("@/components/demos/receiper-printer"), { ssr: false }),
  "scanner-card-stream": dynamic(() => import("@/components/demos/scanner-card-stream"), { ssr: false }),
  "scroll-morth-hero": dynamic(() => import("@/components/demos/scroll-morth-hero"), { ssr: false }),
  "skincare-product-shelf": dynamic(() => import("@/components/demos/skincare-product-shelf"), { ssr: false }),
  "sneaker-product-hero": dynamic(() => import("@/components/demos/sneaker-product-hero"), { ssr: false }),
  "stone-house-scroll-hero": dynamic(() => import("@/components/demos/stone-house-scroll-hero"), { ssr: false }),
  "sushi-menu": dynamic(() => import("@/components/demos/sushi-menu"), { ssr: false }),
  "team-rail": dynamic(() => import("@/components/demos/team-rail"), { ssr: false }),
  "tilted-grid-hero": dynamic(() => import("@/components/demos/tilted-grid-hero"), { ssr: false }),
  "tumble-deck": dynamic(() => import("@/components/demos/tumble-deck"), { ssr: false }),
  "wallet-card": dynamic(() => import("@/components/demos/wallet-card"), { ssr: false }),
};

export default function DemoView({ slug }: { slug: string }) {
  const Demo = DEMOS[slug];
  return Demo ? <Demo /> : null;
}
