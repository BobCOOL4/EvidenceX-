import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "@/components/evidencex/marketing";
import { pageHead } from "@/lib/demo/head";
export const Route = createFileRoute("/about")({
  head: () => pageHead("about"),
  component: Page,
});
function Page() {
  return <AboutPage />;
}
