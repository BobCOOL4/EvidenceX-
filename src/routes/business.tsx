import { createFileRoute } from "@tanstack/react-router";
import { BusinessPage } from "@/components/evidencex/marketing";
import { pageHead } from "@/lib/demo/head";
export const Route = createFileRoute("/business")({
  head: () =>
    pageHead("商业模式", "了解 AI 研究订阅、专家服务佣金、企业解决方案与 API 服务的商业闭环。"),
  component: Page,
});
function Page() {
  return <BusinessPage />;
}
