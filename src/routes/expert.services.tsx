import { createFileRoute } from "@tanstack/react-router";
import { ServicesPage } from "@/components/evidencex/operations";
import { pageHead } from "@/lib/demo/head";
export const Route = createFileRoute("/expert/services")({
  head: () => pageHead("expertServices"),
  component: Page,
});
function Page() {
  return <ServicesPage />;
}
