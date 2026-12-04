import { createFileRoute } from "@tanstack/react-router";
import { ResearchPage } from "@/components/evidencex/marketing";
import { pageHead } from "@/lib/demo/head";
export const Route = createFileRoute("/research")({
  head: () => pageHead("研究案例", "通过虚构 Nova Protocol 体验 EvidenceX 的普通与专业研究报告。"),
  component: Page,
});
function Page() {
  return <ResearchPage />;
}
