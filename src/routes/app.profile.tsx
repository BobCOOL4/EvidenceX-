import { createFileRoute } from "@tanstack/react-router";
import { ProfilePage } from "@/components/evidencex/operations";
import { pageHead } from "@/lib/demo/head";
export const Route = createFileRoute("/app/profile")({
  head: () => pageHead("个人中心", "管理 Demo 资料并切换用户、专家与运营身份。"),
  component: Page,
});
function Page() {
  return <ProfilePage />;
}
