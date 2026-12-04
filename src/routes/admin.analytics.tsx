import { createFileRoute } from "@tanstack/react-router";
import { AdminHome } from "@/components/evidencex/operations";
import { pageHead } from "@/lib/demo/head";
export const Route = createFileRoute("/admin/analytics")({
  head: () => pageHead("平台数据分析", "查看 Demo 用户增长、研究模式、订单完成与平台佣金收入。"),
  component: Page,
});
function Page() {
  return <AdminHome analytics />;
}
