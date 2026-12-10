import { createFileRoute } from "@tanstack/react-router";
import { ClubExperience } from "@/components/club-experience";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "InnoTech Club — Where Technology Meets Adventure" },
      {
        name: "description",
        content:
          "Explore, innovate, and create with the InnoTech Club community of technology enthusiasts and makers.",
      },
      { property: "og:title", content: "InnoTech Club — Where Technology Meets Adventure" },
      {
        property: "og:description",
        content: "Explore, innovate, and create with the crew of innovation.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <ClubExperience />;
}
