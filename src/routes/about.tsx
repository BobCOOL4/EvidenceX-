import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "@/components/evidencex/marketing";
import { pageHead } from "@/lib/demo/head";
export const Route = createFileRoute("/about")({
  head: () => pageHead("关于我们", "EvidenceX 的使命：让专业研究能力不再只属于少数专家。"),
  component: Page,
});
function Page() {
  return <AboutPage />;
}
