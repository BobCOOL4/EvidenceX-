import { createFileRoute } from "@tanstack/react-router";
import { Orders } from "@/components/evidencex/operations";
import { pageHead } from "@/lib/demo/head";
export const Route = createFileRoute("/admin/orders")({
  head: () => pageHead("adminOrders"),
  component: Page,
});
function Page() {
  return <Orders role="admin" />;
}
