import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/evidencex/marketing";
import { pageHead } from "@/lib/demo/head";
export const Route = createFileRoute("/privacy")({
  head: () => pageHead("privacy"),
  component: Page,
});
function Page() {
  return <LegalPage />;
}
