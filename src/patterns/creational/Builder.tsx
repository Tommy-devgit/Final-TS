import { useState } from "react";

/** Product */
class Card {
  header = "";
  body = "";
  footer = "";
  badge?: string;

  render(): string {
    return `[${this.badge ?? "No Badge"}] ${this.header} | ${this.body} | ${this.footer}`;
  }
}

/** Builder */
class CardBuilder {
  private card = new Card();

  buildHeader(text: string) { this.card.header = text; return this; }
  buildBody(text: string)   { this.card.body = text;   return this; }
  buildFooter(text: string) { this.card.footer = text; return this; }
  addBadge(text: string)    { this.card.badge = text;  return this; }
  reset() { this.card = new Card(); return this; }

  getResult() { return this.card; }
}

export default function Builder() {
  const [header, setHeader] = useState("Welcome");
  const [body, setBody] = useState("Built with the Builder pattern");
  const [footer, setFooter] = useState("© 2025");
  const [badge, setBadge] = useState("Info");
  const [preview, setPreview] = useState("");

  const handleBuild = () => {
    const b = new CardBuilder()
      .buildHeader(header)
      .buildBody(body)
      .buildFooter(footer);

    if (badge.trim()) b.addBadge(badge.trim());

    const card = b.getResult();
    setPreview(card.render());
  };

  return (
    <section className="space-y-4">
      <header>
        <h2 className="text-xl font-bold">Builder</h2>
        <p className="text-gray-600">Construct a Card step by step with a fluent interface.</p>
      </header>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="p-4 bg-white rounded shadow space-y-3">
          <Text label="Header" value={header} onChange={setHeader} />
          <Text label="Body" value={body} onChange={setBody} />
          <Text label="Footer" value={footer} onChange={setFooter} />
          <Text label="Badge (optional)" value={badge} onChange={setBadge} />
          <button onClick={handleBuild} className="px-3 py-2 bg-black text-white rounded">
            Build Card
          </button>
        </div>

        <div className="p-4 bg-white rounded shadow">
          <h3 className="font-semibold mb-2">Preview</h3>
          <p className="whitespace-pre-wrap">{preview || "← Fill fields and click Build"}</p>
        </div>
      </div>
    </section>
  );
}

function Text({
  label, value, onChange
}: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <label className="block">
      <span className="text-sm text-gray-700">{label}</span>
      <input
        className="mt-1 w-full border rounded px-2 py-1"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  );
}
