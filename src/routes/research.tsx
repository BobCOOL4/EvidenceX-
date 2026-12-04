import { createFileRoute } from "@tanstack/react-router";
import { ResearchPage } from "@/components/evidencex/marketing";
import { pageHead } from "@/lib/demo/head";
export const Route = createFileRoute("/research")({
  head: () => pageHead("cases"),
  component: Page,
});
function Page() {
  return <ResearchPage />;
}
