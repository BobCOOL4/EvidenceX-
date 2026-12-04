import { createFileRoute } from "@tanstack/react-router";
import { BusinessPage } from "@/components/evidencex/marketing";
import { pageHead } from "@/lib/demo/head";
export const Route = createFileRoute("/business")({
  head: () => pageHead("business"),
  component: Page,
});
function Page() {
  return <BusinessPage />;
}
