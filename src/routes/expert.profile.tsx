import { createFileRoute } from "@tanstack/react-router";
import { ProfilePage } from "@/components/evidencex/operations";
import { pageHead } from "@/lib/demo/head";
export const Route = createFileRoute("/expert/profile")({
  head: () => pageHead("expertProfile"),
  component: Page,
});
function Page() {
  return <ProfilePage expert />;
}
