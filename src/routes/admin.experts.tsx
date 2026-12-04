import { createFileRoute } from "@tanstack/react-router";
import { AdminExperts } from "@/components/evidencex/operations";
import { pageHead } from "@/lib/demo/head";
export const Route = createFileRoute("/admin/experts")({
  head: () => pageHead("adminExperts"),
  component: Page,
});
function Page() {
  return <AdminExperts />;
}
