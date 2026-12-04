import { createFileRoute } from "@tanstack/react-router";
import { Orders } from "@/components/evidencex/operations";
import { pageHead } from "@/lib/demo/head";
export const Route = createFileRoute("/expert/orders")({
  head: () => pageHead("专家订单管理", "接受服务订单，保留 AI 原始报告并提交独立研究补充。"),
  component: Page,
});
function Page() {
  return <Orders role="expert" />;
}
