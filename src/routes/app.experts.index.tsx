import { createFileRoute } from "@tanstack/react-router";
import { ExpertMarket } from "@/components/evidencex/experts";
import { pageHead } from "@/lib/demo/head";
export const Route = createFileRoute("/app/experts/")({
  head: () => pageHead("expertMarket"),
  component: Page,
});
function Page() {
  return <ExpertMarket />;
}
