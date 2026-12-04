import { createFileRoute } from "@tanstack/react-router";
import { ExpertDashboard } from "@/components/evidencex/operations";
import { pageHead } from "@/lib/demo/head";
export const Route = createFileRoute("/expert/dashboard")({
  head: () => pageHead("expertDashboard"),
  component: Page,
});
function Page() {
  return <ExpertDashboard />;
}
