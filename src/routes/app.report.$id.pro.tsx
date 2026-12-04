import { createFileRoute } from "@tanstack/react-router";
import { Report } from "@/components/evidencex/research";
import { pageHead } from "@/lib/demo/head";
export const Route = createFileRoute("/app/report/$id/pro")({
  head: () => pageHead("proReport"),
  component: Page,
});
function Page() {
  return <Report id={Route.useParams().id} pro />;
}
