import { createFileRoute } from "@tanstack/react-router";

import { LegalPlaceholder } from "@/components/site/LegalPlaceholder";

const TITLE = "Terms | Ecomtik";
const DESCRIPTION = "Website-use conditions and information about separately agreed Ecomtik service engagements.";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: TermsPage,
});

function TermsPage() {
  return <LegalPlaceholder title="Terms" />;
}
