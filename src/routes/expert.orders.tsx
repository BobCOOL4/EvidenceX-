import { createFileRoute } from "@tanstack/react-router";
import { Orders } from "@/components/evidencex/operations";
import { pageHead } from "@/lib/demo/head";
export const Route = createFileRoute("/expert/orders")({
  head: () => pageHead("expertOrders"),
  component: Page,
});
function Page() {
  return <Orders role="expert" />;
}
