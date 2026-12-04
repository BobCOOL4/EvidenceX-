import { createFileRoute } from "@tanstack/react-router";
import { AdminHome } from "@/components/evidencex/operations";
import { pageHead } from "@/lib/demo/head";
export const Route = createFileRoute("/admin/")({
  head: () => pageHead("adminOverview"),
  component: Page,
});
function Page() {
  return <AdminHome />;
}
