import { createFileRoute } from "@tanstack/react-router";
import { CategoryPage } from "@/components/category-page";

export const Route = createFileRoute("/series")({
  head: () => ({
    meta: [
      { title: "Web Series · CineTrack Pro" },
      {
        name: "description",
        content: "Track binge-worthy web series with season and episode counters.",
      },
    ],
  }),
  component: () => (
    <CategoryPage
      category="series"
      title="Web Series"
      blurb="K-dramas, prestige TV, sitcoms — count every season and every episode."
    />
  ),
});
