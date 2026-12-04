import { createFileRoute } from "@tanstack/react-router";
import { Workspace } from "@/components/evidencex/research";
import { pageHead } from "@/lib/demo/head";
export const Route = createFileRoute("/app/")({
  head: () => pageHead("研究工作台", "创建模拟研究任务，体验 EvidenceX 证据整理与报告生成。"),
  component: Page,
});
function Page() {
  return <Workspace />;
}
