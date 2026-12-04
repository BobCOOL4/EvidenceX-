import { createFileRoute } from "@tanstack/react-router";
import { Report } from "@/components/evidencex/research";
import { pageHead } from "@/lib/demo/head";
export const Route = createFileRoute("/app/report/$id/")({
  head: () => pageHead("普通研究报告", "查看 EvidenceX 简明调查结论、关键事项与证据状态。"),
  component: Page,
});
function Page() {
  return <Report id={Route.useParams().id} />;
}
