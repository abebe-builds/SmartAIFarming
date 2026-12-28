import { createFileRoute } from "@tanstack/react-router";
import { AboutMeContent } from "@/components/AboutMeContent";

export const Route = createFileRoute("/app/about")({
  head: () => ({ meta: [{ title: "About me — Smart AI Farming" }] }),
  component: AppAboutPage,
});

function AppAboutPage() {
  return <AboutMeContent mode="app" />;
}
