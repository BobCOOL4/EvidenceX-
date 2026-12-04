import { createFileRoute } from "@tanstack/react-router";
import { ExpertDetail } from "@/components/evidencex/experts";
import { pageHead } from "@/lib/demo/head";
export const Route = createFileRoute("/app/experts/$id")({
  head: () =>
    pageHead("专家详情与预约", "了解 Demo 顾问的专业介绍、服务标准与示例价格，创建模拟服务订单。"),
  component: Page,
});
function Page() {
  return <ExpertDetail id={Route.useParams().id} />;
}
