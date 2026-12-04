import { createFileRoute } from "@tanstack/react-router";
import { Workspace } from "@/components/evidencex/research";
import { pageHead } from "@/lib/demo/head";
export const Route = createFileRoute("/app/pro")({
  head: () => pageHead("专业研究", "深入多维度研究、证据分析与专业报告。"),
  component: Page,
});
function Page() {
  return <Workspace proOnly />;
}
