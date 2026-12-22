import { createFileRoute, redirect } from "@tanstack/react-router";

// Old address of the aviation page: send visitors and search engines to /aviation/ for good.
export const Route = createFileRoute("/private-jet-cleaning")({
  staticData: { sitemap: false },
  beforeLoad: () => {
    throw redirect({ to: "/aviation/", statusCode: 301 });
  },
});
