import { useEffect, useState } from "react";

/** Simple event emitter for reactivity */
type Listener = () => void;

class SettingsManager {
  private static _instance: SettingsManager;
  static get instance() {
    if (!this._instance) this._instance = new SettingsManager();
    return this._instance;
  }

  private _theme: "light" | "dark" = "light";
  private _count = 0;
  private listeners: Set<Listener> = new Set();

  get theme() { return this._theme; }
  set theme(v: "light" | "dark") { this._theme = v; this.emit(); }

  get count() { return this._count; }
  inc() { this._count += 1; this.emit(); }
  dec() { this._count -= 1; this.emit(); }

  subscribe(fn: Listener) { this.listeners.add(fn); return () => { this.listeners.delete(fn); }; }
  private emit() { this.listeners.forEach(fn => fn()); }
}

function useSettings() {
  const mgr = SettingsManager.instance;
  const [, setTick] = useState(0);
  useEffect(() => mgr.subscribe(() => setTick(t => t + 1)), [mgr]);
  return mgr;
}

function Panel({ title }: { title: string }) {
  const s = useSettings();
  return (
    <div className="p-4 rounded border bg-white space-y-2">
      <div className="font-semibold">{title}</div>
      <div>Theme: <span className="font-mono">{s.theme}</span></div>
      <div>Count: <span className="font-mono">{s.count}</span></div>
      <div className="flex gap-2">
        <button className="px-2 py-1 bg-black text-white rounded" onClick={() => s.inc()}>Inc</button>
        <button className="px-2 py-1 bg-gray-200 rounded" onClick={() => s.dec()}>Dec</button>
        <button
          className="px-2 py-1 bg-black text-white rounded"
          onClick={() => s.theme = (s.theme === "light" ? "dark" : "light")}
        >
          Toggle Theme
        </button>
      </div>
    </div>
  );
}

export default function SingletonDemo() {
  return (
    <section className="space-y-4">
      <header>
        <h2 className="text-xl font-bold">Singleton</h2>
        <p className="text-gray-600">Both panels share the same single instance of SettingsManager.</p>
      </header>

      <div className="grid md:grid-cols-2 gap-4">
        <Panel title="Panel A" />
        <Panel title="Panel B" />
      </div>
    </section>
  );
}
