import { createFileRoute } from "@tanstack/react-router";
import { ProductPage } from "@/components/evidencex/marketing";
import { pageHead } from "@/lib/demo/head";
export const Route = createFileRoute("/product")({
  head: () => pageHead("产品能力", "了解 EvidenceX 研究引擎、统一证据层与专业协作流程。"),
  component: Page,
});
function Page() {
  return <ProductPage />;
}
