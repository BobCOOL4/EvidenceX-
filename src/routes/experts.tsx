import { createFileRoute } from "@tanstack/react-router";
import { ExpertMarket } from "@/components/evidencex/experts";
import { pageHead } from "@/lib/demo/head";
export const Route = createFileRoute("/experts")({
  head: () =>
    pageHead("专家市场", "寻找智能合约、DeFi、链上数据与代币经济模型领域的 Demo 专业顾问。"),
  component: Page,
});
function Page() {
  return <ExpertMarket publicPage />;
}
