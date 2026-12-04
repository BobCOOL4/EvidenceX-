import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });
  it.each([
    ["/product", "/product"],
    ["/research", "/research"],
    ["/experts", "/experts"],
    ["/how-it-works", "/how-it-works"],
    ["/privacy", "/privacy"],
    ["/terms", "/terms"],
    ["/business", "/business"],
    ["/about", "/about"],
    ["/app", "/app/"],
    ["/app/history", "/app/history"],
    ["/app/pro", "/app/pro"],
    ["/app/report/nova", "/app/report/$id/"],
    ["/app/report/nova/pro", "/app/report/$id/pro"],
    ["/app/experts", "/app/experts/"],
    ["/app/experts/e1", "/app/experts/$id"],
    ["/app/orders", "/app/orders"],
    ["/app/profile", "/app/profile"],
    ["/expert/dashboard", "/expert/dashboard"],
    ["/expert/services", "/expert/services"],
    ["/expert/orders", "/expert/orders"],
    ["/expert/profile", "/expert/profile"],
    ["/expert/earnings", "/expert/earnings"],
    ["/admin", "/admin/"],
    ["/admin/experts", "/admin/experts"],
    ["/admin/orders", "/admin/orders"],
    ["/admin/research", "/admin/research"],
    ["/admin/analytics", "/admin/analytics"],
  ])("resolves the requested EvidenceX page %s", (path, expectedId) => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes(path).at(-1)?.routeId).toBe(expectedId);
  });
});
