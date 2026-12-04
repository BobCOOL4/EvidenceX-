import { createFileRoute } from "@tanstack/react-router";
import { AdminResearch } from "@/components/evidencex/operations";
import { pageHead } from "@/lib/demo/head";
export const Route = createFileRoute("/admin/research")({
  head: () => pageHead("adminResearch"),
  component: Page,
});
function Page() {
  return <AdminResearch />;
}
