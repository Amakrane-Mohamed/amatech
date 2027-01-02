import type { MetadataRoute } from "next";
const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://amatech-alpha.vercel.app";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["/apps/yearly-planner", "/apps/yearly-planner/privacy-policy", "/apps/yearly-planner/terms-of-use", "/apps/yearly-planner/support", "", "/apps/christmas-jigsaw", "/apps/christmas-jigsaw/privacy", "/apps/christmas-jigsaw/terms", "/apps/christmas-jigsaw/support", "/apps/drop-jigsaw-solitaire", "/apps/drop-jigsaw-solitaire/privacy", "/apps/drop-jigsaw-solitaire/terms", "/apps/drop-jigsaw-solitaire/support", "/apps/vision-board-2027", "/apps/vision-board-2027/privacy", "/apps/vision-board-2027/terms", "/apps/2027-yearly-planner", "/apps/2027-yearly-planner/privacy", "/apps/2027-yearly-planner/terms", "/apps/2027-yearly-planner/support"].map(route => ({url: new URL(route || "/", base).toString()}));
}
