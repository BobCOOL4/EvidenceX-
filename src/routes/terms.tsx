import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/evidencex/marketing";
import { pageHead } from "@/lib/demo/head";
export const Route = createFileRoute("/terms")({
  head: () => pageHead("terms"),
  component: Page,
});
function Page() {
  return <LegalPage terms />;
}
