import { createFileRoute } from "@tanstack/react-router";
import { Orders } from "@/components/evidencex/operations";
import { pageHead } from "@/lib/demo/head";
export const Route = createFileRoute("/admin/orders")({
  head: () => pageHead("平台订单管理", "统一查看跨端 Demo 订单、状态与佣金明细。"),
  component: Page,
});
function Page() {
  return <Orders role="admin" />;
}
