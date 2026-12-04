import { createFileRoute } from "@tanstack/react-router";
import { ExpertDashboard } from "@/components/evidencex/operations";
import { pageHead } from "@/lib/demo/head";
export const Route = createFileRoute("/expert/dashboard")({
  head: () => pageHead("专家工作台", "管理专家接单状态、服务表现与示例收益。"),
  component: Page,
});
function Page() {
  return <ExpertDashboard />;
}
