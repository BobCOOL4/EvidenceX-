import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/evidencex/marketing";
import { pageHead } from "@/lib/demo/head";
export const Route = createFileRoute("/privacy")({
  head: () => pageHead("隐私说明", "EvidenceX 前端演示隐私与本地数据说明。"),
  component: Page,
});
function Page() {
  return <LegalPage />;
}
