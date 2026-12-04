import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/evidencex/marketing";
import { pageHead } from "@/lib/demo/head";
export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "让每个人都能获得专业研究能力",
      "EvidenceX 连接 AI 研究能力与人类专业知识，提供证据驱动的研究与专家服务。",
    ),
  component: Page,
});
function Page() {
  return <HomePage />;
}
