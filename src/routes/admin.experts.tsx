import { createFileRoute } from "@tanstack/react-router";
import { AdminExperts } from "@/components/evidencex/operations";
import { pageHead } from "@/lib/demo/head";
export const Route = createFileRoute("/admin/experts")({
  head: () => pageHead("专家审核管理", "审核 Demo 专家资料、申请领域与服务标准。"),
  component: Page,
});
function Page() {
  return <AdminExperts />;
}
