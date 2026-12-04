import { createFileRoute } from "@tanstack/react-router";
import { ProductPage } from "@/components/evidencex/marketing";
import { pageHead } from "@/lib/demo/head";
export const Route = createFileRoute("/product")({
  head: () => pageHead("product"),
  component: Page,
});
function Page() {
  return <ProductPage />;
}
