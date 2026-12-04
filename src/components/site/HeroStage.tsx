import { useEffect, useState } from "react";
import { RotateCcw } from "lucide-react";
import { BlueprintDiagram } from "@/components/brainstorm/BlueprintDiagram";
import type { Blueprint } from "@/lib/brainstorm";

// An example of the kind of blueprint Zel drafts. It is a sample for illustration, not a real client project.
const SAMPLE: Blueprint = {
  headline: "AI receptionist for a clinic",
  nodes: [
    { id: "phone", label: "Phone line", kind: "channel", detail: "Patients call the clinic number." },
    { id: "wa", label: "WhatsApp", kind: "channel", detail: "Patients message on WhatsApp." },
    { id: "ai", label: "Receptionist", kind: "ai", detail: "Answers questions and handles bookings." },
    { id: "book", label: "Book appointment", kind: "tool", detail: "Finds a free slot and books it." },
    { id: "remind", label: "Send reminder", kind: "tool", detail: "Reminds the patient the day before." },
    { id: "faq", label: "Clinic hours and FAQ", kind: "data", detail: "Opening hours, prices, directions." },
    { id: "mem", label: "Patient memory", kind: "memory", detail: "Remembers past visits and preferences." },
    { id: "desk", label: "Front desk", kind: "human", detail: "Takes over anything tricky." },
  ],
  edges: [
    { from: "phone", to: "ai" }, { from: "wa", to: "ai" }, { from: "ai", to: "book" }, { from: "ai", to: "remind" },
    { from: "faq", to: "ai" }, { from: "ai", to: "mem" }, { from: "book", to: "desk" }, { from: "ai", to: "desk", label: "hands over" },
  ],
  memory: {}, journey: [], phases: [], needs: [], assumptions: [],
};

/** The blueprint builder drawing itself on the home page, then replaying. */
export function HeroStage() {
  const [run, setRun] = useState(0);
  const [built, setBuilt] = useState(false);
  useEffect(() => {
    if (!built) return;
    const t = setTimeout(() => { setBuilt(false); setRun((r) => r + 1); }, 9000);
    return () => clearTimeout(t);
  }, [built]);
  return (
    <div className="overflow-hidden rounded-chat border border-border-hi bg-card shadow-chat">
      <div className="flex items-center gap-3 border-b border-border px-4 py-3">
        <span className="flex gap-1.5" aria-hidden="true"><i className="size-2.5 rounded-full bg-[#FF7A59]" /><i className="size-2.5 rounded-full bg-[#F2A93B]" /><i className="size-2.5 rounded-full bg-[#19B8A6]" /></span>
        <p className="min-w-0 flex-1 truncate text-sm text-muted-foreground">Example blueprint: AI receptionist for a clinic</p>
        <button type="button" onClick={() => { setBuilt(false); setRun((r) => r + 1); }} className="inline-flex items-center gap-1.5 rounded-lg border border-border-hi px-3 py-1.5 text-sm text-foreground hover:bg-secondary"><RotateCcw className="size-4" aria-hidden="true" />Replay</button>
      </div>
      <div className="p-3 md:p-5"><BlueprintDiagram key={run} bp={SAMPLE} live onBuilt={() => setBuilt(true)} /></div>
    </div>
  );
}
