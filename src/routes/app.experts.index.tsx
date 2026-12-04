import { createFileRoute } from "@tanstack/react-router";
import { ExpertMarket } from "@/components/evidencex/experts";
import { pageHead } from "@/lib/demo/head";
export const Route = createFileRoute("/app/experts/")({
  head: () => pageHead("选择专业顾问", "根据研究领域、服务类型与价格筛选 Demo 专家。"),
  component: Page,
});
function Page() {
  return <ExpertMarket />;
}
