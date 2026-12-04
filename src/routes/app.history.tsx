import { createFileRoute } from "@tanstack/react-router";
import { Workspace } from "@/components/evidencex/research";
import { z } from "zod";
import { pageHead } from "@/lib/demo/head";
export const Route = createFileRoute("/app/history")({
  validateSearch: z.object({ q: z.string().optional() }),
  head: () => pageHead("history"),
  component: Page,
});
function Page() {
  return <Workspace historyOnly initialSearch={Route.useSearch().q ?? ""} />;
}
