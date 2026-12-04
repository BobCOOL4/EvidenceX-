import { describe, expect, it } from "vitest";
import {
  commissionSplit,
  createInitialState,
  evidence,
  expertEarnings,
  transitionOrder,
} from "./model";
describe("EvidenceX Demo rules", () => {
  it("splits the brief’s 100 yuan example into 80 for expert and 20 for platform", () => {
    expect(commissionSplit(100, 20)).toEqual({ expert: 80, platform: 20 });
  });
  it("recalculates adjustable commission without losing money to rounding", () => {
    expect(commissionSplit(180, 25)).toEqual({ expert: 135, platform: 45 });
  });
  it("contains at least six independent Demo experts", () => {
    const s = createInitialState();
    expect(s.experts).toHaveLength(6);
    expect(new Set(s.experts.map((e) => e.field)).size).toBe(6);
  });
  it("seeds at least eight shared orders covering every required status", () => {
    const s = createInitialState();
    expect(s.orders).toHaveLength(8);
    expect(new Set(s.orders.map((o) => o.status))).toEqual(
      new Set(["pending", "accepted", "active", "review", "completed", "cancelled"]),
    );
  });
  it("allows expert accept, start, delivery and user confirmation in order", () => {
    const original = createInitialState().orders[0];
    if (!original) throw new Error("seed required");
    const accepted = transitionOrder(original, "accept");
    expect(accepted.status).toBe("accepted");
    const active = transitionOrder(accepted, "start");
    expect(active.status).toBe("active");
    const delivered = transitionOrder(
      { ...active, delivery: "独立专业意见", evidence: "独立补充证据" },
      "deliver",
    );
    expect(delivered.status).toBe("review");
    expect(transitionOrder(delivered, "confirm").status).toBe("completed");
  });
  it("allows rejecting pending orders", () => {
    const original = createInitialState().orders[0];
    if (!original) throw new Error("seed required");
    expect(transitionOrder(original, "reject").status).toBe("cancelled");
  });
  it("does not let a user confirm a pending service", () => {
    const original = createInitialState().orders[0];
    if (!original) throw new Error("seed required");
    expect(transitionOrder(original, "confirm").status).toBe("pending");
  });
  it("credits expert earnings only after user confirms delivery", () => {
    const original = createInitialState().orders[0];
    if (!original) throw new Error("seed required");
    const review = { ...original, status: "review" as const };
    expect(expertEarnings([review], "e1")).toBe(0);
    expect(expertEarnings([transitionOrder(review, "confirm")], "e1")).toBe(144);
  });
  it("keeps AI evidence unchanged while adding an expert delivery", () => {
    const original = createInitialState().orders[0];
    if (!original) throw new Error("seed required");
    const before = JSON.stringify(evidence);
    transitionOrder(
      { ...original, status: "active", delivery: "专家意见", evidence: "不同证据" },
      "deliver",
    );
    expect(evidence[0]?.description).toContain("源码公开不等于已完成安全审计");
    expect(JSON.stringify(evidence)).toBe(before);
  });
  it("maintains the three evidence states without a safety score", () => {
    expect(new Set(evidence.map((e) => e.status))).toEqual(
      new Set(["verified", "needs_attention", "unconfirmed"]),
    );
    expect(evidence.find((e) => e.id === "ev5")?.kind).toBe("数据缺失");
  });
});
