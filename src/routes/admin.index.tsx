import { createFileRoute } from "@tanstack/react-router";
import { AdminHome } from "@/components/evidencex/operations";
import { pageHead } from "@/lib/demo/head";
export const Route = createFileRoute("/admin/")({
  head: () => pageHead("平台管理概览", "统一查看 Demo 用户、研究、专家服务与平台收入。"),
  component: Page,
});
function Page() {
  return <AdminHome />;
}
