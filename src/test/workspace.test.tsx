import { fireEvent, render, screen } from "@testing-library/react";
import {
  createMemoryHistory,
  createRootRoute,
  createRouter,
  RouterProvider,
} from "@tanstack/react-router";
import { describe, expect, it } from "vitest";
import { Workspace } from "@/components/evidencex/research";
import { DemoProvider } from "@/lib/demo/store";
import i18n from "@/lib/i18n";

async function renderWorkspace() {
  const rootRoute = createRootRoute({
    component: () => (
      <DemoProvider>
        <Workspace />
      </DemoProvider>
    ),
  });
  const router = createRouter({
    routeTree: rootRoute,
    history: createMemoryHistory({ initialEntries: ["/"] }),
  });
  await router.load();
  return render(<RouterProvider router={router} />);
}

describe("AI research workspace priorities", () => {
  it("opens with normal research selected and professional research opt-in", async () => {
    await renderWorkspace();
    expect(screen.getByRole("button", { name: /普通模式/ })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(screen.getByRole("button", { name: /专业模式/ })).toHaveAttribute(
      "aria-pressed",
      "false",
    );
    expect(screen.getAllByRole("button", { name: /研究$/ }).length).toBeGreaterThanOrEqual(5);
  });

  it("asks for a research subject instead of starting an empty task", async () => {
    await renderWorkspace();
    fireEvent.click(screen.getByRole("button", { name: /开始研究/ }));
    expect(screen.getByRole("alert")).toHaveTextContent(i18n.t("workspace.required"));
  });
});
