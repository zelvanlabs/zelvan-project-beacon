import { describe, expect, it } from "vitest";
import { buildSteps, neighbours, pickGlyph } from "@/lib/blueprint-viz";

describe("pickGlyph", () => {
  it("gives AI, memory and people their own widgets whatever they are called", () => {
    expect(pickGlyph({ kind: "ai", label: "Calendar bot" })).toBe("ai");
    expect(pickGlyph({ kind: "memory", label: "Customer database" })).toBe("brain");
    expect(pickGlyph({ kind: "human", label: "Front desk" })).toBe("person");
  });
  it("picks a different widget for different tools", () => {
    const g = (label: string) => pickGlyph({ kind: "tool", label });
    expect(g("Book appointment")).toBe("calendar");
    expect(g("Send reminder")).toBe("bell");
    expect(g("Take payment")).toBe("card");
    expect(g("Update CRM")).toBe("contacts");
    expect(new Set(["Book appointment", "Send reminder", "Take payment", "Update CRM"].map(g)).size).toBe(4);
  });
  it("falls back to a sensible default per kind", () => {
    expect(pickGlyph({ kind: "tool", label: "Zzz" })).toBe("cog");
    expect(pickGlyph({ kind: "data", label: "Zzz" })).toBe("database");
    expect(pickGlyph({ kind: "channel", label: "Zzz" })).toBe("chat");
  });
  it("uses the detail text when the label says nothing", () => {
    expect(pickGlyph({ kind: "tool", label: "Step 2", detail: "Sends a reminder the day before." })).toBe("bell");
  });
  it("recognises channels", () => {
    expect(pickGlyph({ kind: "channel", label: "WhatsApp" })).toBe("whatsapp");
    expect(pickGlyph({ kind: "channel", label: "Phone line" })).toBe("phone");
    expect(pickGlyph({ kind: "channel", label: "Website chat" })).toBe("chat");
  });
});

const bp = {
  nodes: [
    { id: "a", label: "Chat", kind: "channel" as const },
    { id: "b", label: "Assistant", kind: "ai" as const },
    { id: "c", label: "Book", kind: "tool" as const },
    { id: "d", label: "Team", kind: "human" as const },
  ],
  edges: [{ from: "a", to: "b" }, { from: "b", to: "c" }, { from: "b", to: "d" }, { from: "b", to: "zzz" }],
};

describe("buildSteps", () => {
  const steps = buildSteps(bp);
  it("places every box once and draws every valid arrow once", () => {
    expect(steps.filter((s) => s.type === "node")).toHaveLength(4);
    expect(steps.filter((s) => s.type === "edge")).toHaveLength(3);
  });
  it("never draws an arrow before both of its boxes exist", () => {
    const placed = new Set<string>();
    for (const s of steps) {
      if (s.type === "node") placed.add(s.id);
      else { const e = bp.edges[s.index]!; expect(placed.has(e.from) && placed.has(e.to)).toBe(true); }
    }
  });
  it("builds left to right", () => {
    const ids = steps.filter((s): s is Extract<typeof s, { type: "node" }> => s.type === "node").map((s) => s.id);
    expect(ids).toEqual(["a", "b", "c", "d"]);
  });
});

describe("neighbours", () => {
  it("lists what feeds a box and what it feeds", () => {
    const n = neighbours(bp, "b");
    expect(n.from.map((x) => x.id)).toEqual(["a"]);
    expect(n.to.map((x) => x.id)).toEqual(["c", "d"]);
  });
});
