import { createFileRoute } from "@tanstack/react-router";
import { ExpertMarket } from "@/components/evidencex/experts";
import { pageHead } from "@/lib/demo/head";
export const Route = createFileRoute("/experts")({
  head: () => pageHead("experts"),
  component: Page,
});
function Page() {
  return <ExpertMarket publicPage />;
}
