import { createFileRoute } from "@tanstack/react-router";
import { Orders } from "@/components/evidencex/operations";
import { pageHead } from "@/lib/demo/head";
export const Route = createFileRoute("/app/orders")({
  head: () => pageHead("我的服务订单", "跟踪模拟专家订单、交付结果、确认与评价。"),
  component: Page,
});
function Page() {
  return <Orders />;
}
