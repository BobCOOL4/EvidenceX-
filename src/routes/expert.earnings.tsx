import { createFileRoute } from "@tanstack/react-router";
import { EarningsPage } from "@/components/evidencex/operations";
import { pageHead } from "@/lib/demo/head";
export const Route = createFileRoute("/expert/earnings")({
  head: () => pageHead("earnings"),
  component: Page,
});
function Page() {
  return <EarningsPage />;
}
