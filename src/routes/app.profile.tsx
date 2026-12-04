import { createFileRoute } from "@tanstack/react-router";
import { ProfilePage } from "@/components/evidencex/operations";
import { pageHead } from "@/lib/demo/head";
export const Route = createFileRoute("/app/profile")({
  head: () => pageHead("profile"),
  component: Page,
});
function Page() {
  return <ProfilePage />;
}
