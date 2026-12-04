import { createFileRoute } from "@tanstack/react-router";
import { HowItWorksPage } from "@/components/evidencex/marketing";
import { pageHead } from "@/lib/demo/head";

export const Route = createFileRoute("/how-it-works")({
  head: () => pageHead("how"),
  component: Page,
});

function Page() {
  return <HowItWorksPage />;
}
