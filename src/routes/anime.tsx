import { createFileRoute } from "@tanstack/react-router";
import { CategoryPage } from "@/components/category-page";

export const Route = createFileRoute("/anime")({
  head: () => ({
    meta: [
      { title: "Anime · CineTrack Pro" },
      {
        name: "description",
        content: "Your anime backlog, watching list, and all-time favorites.",
      },
    ],
  }),
  component: () => (
    <CategoryPage
      category="anime"
      title="Anime"
      blurb="Shonen, seinen, slice-of-life — your sub-or-dub log."
    />
  ),
});
