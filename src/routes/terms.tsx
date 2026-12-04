import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/evidencex/marketing";
import { pageHead } from "@/lib/demo/head";
export const Route = createFileRoute("/terms")({
  head: () => pageHead("服务条款", "EvidenceX Demo 服务限制、信息可信度与合规说明。"),
  component: Page,
});
function Page() {
  return <LegalPage terms />;
}
