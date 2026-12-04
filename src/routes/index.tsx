import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/evidencex/marketing";
import { pageHead } from "@/lib/demo/head";
export const Route = createFileRoute("/")({
  head: () => pageHead("home"),
  component: Page,
});
function Page() {
  return <HomePage />;
}
