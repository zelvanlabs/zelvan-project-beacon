import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";
import type { Field } from "@/content/schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type Obj = Record<string, unknown>;

function move<T>(arr: T[], i: number, d: -1 | 1): T[] {
  const j = i + d;
  if (j < 0 || j >= arr.length) return arr;
  const next = [...arr];
  const a = next[i] as T;
  next[i] = next[j] as T;
  next[j] = a;
  return next;
}

function Row({ children, i, n, onMove, onRemove, label }: { children: React.ReactNode; i: number; n: number; onMove: (d: -1 | 1) => void; onRemove: () => void; label: string }) {
  return (
    <li className="rounded-[2px] border border-mist p-3">
      <div className="space-y-3">{children}</div>
      <div className="mt-3 flex gap-2">
        <Button type="button" variant="outline" size="sm" disabled={i === 0} onClick={() => onMove(-1)} aria-label={`Move ${label} up`}><ArrowUp className="size-4" /></Button>
        <Button type="button" variant="outline" size="sm" disabled={i === n - 1} onClick={() => onMove(1)} aria-label={`Move ${label} down`}><ArrowDown className="size-4" /></Button>
        <Button type="button" variant="outline" size="sm" onClick={onRemove} aria-label={`Remove ${label}`}><Trash2 className="size-4" /></Button>
      </div>
    </li>
  );
}

export function FieldEditor({ field, value, onChange, idBase }: { field: Field; value: unknown; onChange: (v: unknown) => void; idBase: string }) {
  const id = `${idBase}-${field.name}`;
  if (field.k === "text")
    return (
      <div>
        <Label htmlFor={id}>{field.label}</Label>
        <Input id={id} value={(value as string) ?? ""} onChange={(e) => onChange(e.target.value)} className="mt-1" />
        {field.hint && <p className="mt-1 text-sm text-ink-soft">{field.hint}</p>}
      </div>
    );
  if (field.k === "area")
    return (
      <div>
        <Label htmlFor={id}>{field.label}</Label>
        <Textarea id={id} rows={3} value={(value as string) ?? ""} onChange={(e) => onChange(e.target.value)} className="mt-1" />
        {field.hint && <p className="mt-1 text-sm text-ink-soft">{field.hint}</p>}
      </div>
    );
  if (field.k === "strings") {
    const list = (value as string[]) ?? [];
    return (
      <fieldset>
        <legend className="text-sm font-medium">{field.label}</legend>
        <ul className="mt-2 space-y-3">
          {list.map((s, i) => (
            <Row key={i} i={i} n={list.length} label={`item ${i + 1}`} onMove={(d) => onChange(move(list, i, d))} onRemove={() => onChange(list.filter((_, j) => j !== i))}>
              {field.area ? (
                <Textarea aria-label={`${field.label} ${i + 1}`} rows={3} value={s} onChange={(e) => onChange(list.map((x, j) => (j === i ? e.target.value : x)))} />
              ) : (
                <Input aria-label={`${field.label} ${i + 1}`} value={s} onChange={(e) => onChange(list.map((x, j) => (j === i ? e.target.value : x)))} />
              )}
            </Row>
          ))}
        </ul>
        <Button type="button" variant="secondary" size="sm" className="mt-3" onClick={() => onChange([...list, ""])}><Plus className="size-4" />Add</Button>
      </fieldset>
    );
  }
  if (field.k === "pairs") {
    const list = (value as [string, string][]) ?? [];
    return (
      <fieldset>
        <legend className="text-sm font-medium">{field.label}</legend>
        <ul className="mt-2 space-y-3">
          {list.map(([a, b], i) => (
            <Row key={i} i={i} n={list.length} label={`${field.noun} ${i + 1}`} onMove={(d) => onChange(move(list, i, d))} onRemove={() => onChange(list.filter((_, j) => j !== i))}>
              <div><Label htmlFor={`${id}-${i}-a`}>{field.a}</Label><Input id={`${id}-${i}-a`} value={a} onChange={(e) => onChange(list.map((x, j) => (j === i ? [e.target.value, x[1]] : x)))} className="mt-1" /></div>
              <div><Label htmlFor={`${id}-${i}-b`}>{field.b}</Label><Textarea id={`${id}-${i}-b`} rows={3} value={b} onChange={(e) => onChange(list.map((x, j) => (j === i ? [x[0], e.target.value] : x)))} className="mt-1" /></div>
            </Row>
          ))}
        </ul>
        <Button type="button" variant="secondary" size="sm" className="mt-3" onClick={() => onChange([...list, ["", ""]])}><Plus className="size-4" />Add {field.noun}</Button>
      </fieldset>
    );
  }
  const list = (value as Obj[]) ?? [];
  const blank = Object.fromEntries(field.of.map((f) => [f.name, ""]));
  return (
    <fieldset>
      <legend className="text-sm font-medium">{field.label}</legend>
      <ul className="mt-2 space-y-3">
        {list.map((item, i) => (
          <Row key={i} i={i} n={list.length} label={`${field.noun} ${i + 1}`} onMove={(d) => onChange(move(list, i, d))} onRemove={() => onChange(list.filter((_, j) => j !== i))}>
            {field.of.map((f) => (
              <FieldEditor key={f.name} field={f} idBase={`${id}-${i}`} value={item[f.name]} onChange={(v) => onChange(list.map((x, j) => (j === i ? { ...x, [f.name]: v } : x)))} />
            ))}
          </Row>
        ))}
      </ul>
      <Button type="button" variant="secondary" size="sm" className="mt-3" onClick={() => onChange([...list, blank])}><Plus className="size-4" />Add {field.noun}</Button>
    </fieldset>
  );
}
