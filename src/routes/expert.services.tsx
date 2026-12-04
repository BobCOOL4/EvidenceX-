import { createFileRoute } from "@tanstack/react-router";
import { ServicesPage } from "@/components/evidencex/operations";
import { pageHead } from "@/lib/demo/head";
export const Route = createFileRoute("/expert/services")({
  head: () => pageHead("我的专业服务", "管理 Demo 专家服务内容、价格与预约时间。"),
  component: Page,
});
function Page() {
  return <ServicesPage />;
}
