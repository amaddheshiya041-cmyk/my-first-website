import { createFileRoute } from "@tanstack/react-router";
import { CategoryPage } from "@/components/category-page";

export const Route = createFileRoute("/movies")({
  head: () => ({
    meta: [
      { title: "Movies · CineTrack Pro" },
      {
        name: "description",
        content: "Track every movie you've watched, plan to watch, or loved.",
      },
    ],
  }),
  component: () => (
    <CategoryPage
      category="movie"
      title="Movies"
      blurb="Your personal cinema diary — Hollywood, Bollywood, world cinema."
    />
  ),
});
