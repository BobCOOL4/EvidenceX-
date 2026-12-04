import { createFileRoute } from "@tanstack/react-router";
import { Report } from "@/components/evidencex/research";
import { pageHead } from "@/lib/demo/head";
export const Route = createFileRoute("/app/report/$id/pro")({
  head: () =>
    pageHead("专业研究报告", "查看合约、钱包、资金流向、Tokenomics、开发活动与交叉验证。"),
  component: Page,
});
function Page() {
  return <Report id={Route.useParams().id} pro />;
}
