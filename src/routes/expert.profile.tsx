import { createFileRoute } from "@tanstack/react-router";
import { ProfilePage } from "@/components/evidencex/operations";
import { pageHead } from "@/lib/demo/head";
export const Route = createFileRoute("/expert/profile")({
  head: () => pageHead("专家资料", "管理 Demo 专家公开资料与服务介绍。"),
  component: Page,
});
function Page() {
  return <ProfilePage expert />;
}
