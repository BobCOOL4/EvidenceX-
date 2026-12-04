import { createFileRoute } from "@tanstack/react-router";
import { Workspace } from "@/components/evidencex/research";
import { pageHead } from "@/lib/demo/head";
export const Route = createFileRoute("/app/pro")({
  head: () => pageHead("pro"),
  component: Page,
});
function Page() {
  return <Workspace proOnly />;
}
