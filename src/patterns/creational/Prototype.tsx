import { useMemo, useState } from "react";

/** Prototype base */
class Widget {
  name: string;
  type: "chart" | "table" | "text";
  settings: { color: string; size: "sm" | "md" | "lg" };

  constructor(
    name: string,
    type: "chart" | "table" | "text",
    settings: { color: string; size: "sm" | "md" | "lg" }
  ) {
    this.name = name;
    this.type = type;
    this.settings = settings;
  }

  clone(mods: Omit<Partial<Widget>, "settings"> & { settings?: Partial<Widget["settings"]> } = {}): Widget {
    // deep-ish copy with overrides
    const settings = { ...this.settings, ...(mods.settings ?? {}) };
    return new Widget(
      mods.name ?? this.name,
      (mods.type as Widget["type"]) ?? this.type,
      settings
    );
  }
}

export default function Prototype() {
  const original = useMemo(
    () => new Widget("Revenue", "chart", { color: "blue", size: "md" }),
    []
  );

  const [clones, setClones] = useState<Widget[]>([]);
  const [draft, setDraft] = useState<Widget | null>(null);

  const handleClone = () => {
    const newClone = original.clone({ name: `Copy ${clones.length + 1}` });
    setDraft(newClone); // open editor
  };

  const saveDraft = () => {
    if (!draft) return;
    setClones((c) => [...c, draft]);
    setDraft(null);
  };

  return (
    <section className="space-y-4">
      <header>
        <h2 className="text-xl font-bold">Prototype</h2>
        <p className="text-gray-600">Clone an object, then adjust its fields before saving.</p>
      </header>

      <div className="p-4 bg-white rounded shadow">
        <h3 className="font-semibold">Original</h3>
        <p className="text-sm text-gray-600">
          {original.name} • {original.type} • color: {original.settings.color} • size: {original.settings.size}
        </p>
      </div>

      <button onClick={handleClone} className="px-3 py-2 bg-black text-white rounded">
        Clone & Edit
      </button>

      {/* Editor */}
      {draft && (
        <div className="p-4 bg-white rounded shadow space-y-3">
          <h3 className="font-semibold">Edit Clone</h3>
          <div className="grid md:grid-cols-2 gap-3">
            <Field label="Name" value={draft.name} onChange={(v) => setDraft(d => d ? d.clone({ name: v }) : d)} />
            <Select
              label="Type"
              value={draft.type}
              options={["chart", "table", "text"]}
              onChange={(v) => setDraft(d => d ? d.clone({ type: v as Widget["type"] }) : d)}
            />
            <Field
              label="Color"
              value={draft.settings.color}
              onChange={(v) => setDraft(d => d ? d.clone({ settings: { color: v } }) : d)}
            />
            <Select
              label="Size"
              value={draft.settings.size}
              options={["sm", "md", "lg"]}
              onChange={(v) => setDraft(d => d ? d.clone({ settings: { size: v as Widget["settings"]["size"] } }) : d)}
            />
          </div>

          <div className="flex gap-2">
            <button className="px-3 py-2 bg-black text-white rounded" onClick={saveDraft}>Save</button>
            <button className="px-3 py-2 bg-gray-200 rounded" onClick={() => setDraft(null)}>Cancel</button>
          </div>
        </div>
      )}

      {/* Saved clones */}
      <div className="grid md:grid-cols-2 gap-3">
        {clones.map((w, i) => (
          <div key={i} className="p-3 bg-white rounded border">
            <div className="font-semibold">{w.name}</div>
            <div className="text-sm text-gray-600">
              {w.type} • color: {w.settings.color} • size: {w.settings.size}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Field({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <label className="block">
      <span className="text-sm">{label}</span>
      <input className="mt-1 w-full border rounded px-2 py-1" value={value} onChange={(e) => onChange(e.target.value)} />
    </label>
  );
}

function Select({
  label, value, options, onChange
}: { label: string; value: string; options: string[]; onChange: (v: string) => void }) {
  return (
    <label className="block">
      <span className="text-sm">{label}</span>
      <select className="mt-1 w-full border rounded px-2 py-1" value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
    </label>
  );
}
