import { createFileRoute } from "@tanstack/react-router";
import { Orders } from "@/components/evidencex/operations";
import { pageHead } from "@/lib/demo/head";
export const Route = createFileRoute("/app/orders")({
  head: () => pageHead("orders"),
  component: Page,
});
function Page() {
  return <Orders />;
}
