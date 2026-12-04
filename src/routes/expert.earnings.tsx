import { createFileRoute } from "@tanstack/react-router";
import { EarningsPage } from "@/components/evidencex/operations";
import { pageHead } from "@/lib/demo/head";
export const Route = createFileRoute("/expert/earnings")({
  head: () => pageHead("专家收益中心", "查看已完成服务收入、平台佣金与模拟结算明细。"),
  component: Page,
});
function Page() {
  return <EarningsPage />;
}
