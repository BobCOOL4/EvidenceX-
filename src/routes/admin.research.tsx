import { createFileRoute } from "@tanstack/react-router";
import { AdminResearch } from "@/components/evidencex/operations";
import { pageHead } from "@/lib/demo/head";
export const Route = createFileRoute("/admin/research")({
  head: () => pageHead("研究任务管理", "查看模拟研究执行、数据获取与报告生成状态。"),
  component: Page,
});
function Page() {
  return <AdminResearch />;
}
