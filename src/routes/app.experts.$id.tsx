import { createFileRoute } from "@tanstack/react-router";
import { ExpertDetail } from "@/components/evidencex/experts";
import { pageHead } from "@/lib/demo/head";
export const Route = createFileRoute("/app/experts/$id")({
  head: () => pageHead("expertDetail"),
  component: Page,
});
function Page() {
  return <ExpertDetail id={Route.useParams().id} />;
}
