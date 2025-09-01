import { useMemo, useState } from "react";

/** Abstract products */
interface IButton { render(): string; }
interface ICheckbox { render(): string; }

/** Concrete products */
class LightButton implements IButton { render() { return "🔵 Light Button"; } }
class DarkButton implements IButton { render() { return "⚫ Dark Button"; } }

class LightCheckbox implements ICheckbox { render() { return "🔷 Light Checkbox"; } }
class DarkCheckbox implements ICheckbox { render() { return "⬛ Dark Checkbox"; } }

/** Abstract factory */
interface WidgetFactory {
  createButton(): IButton;
  createCheckbox(): ICheckbox;
}
/** Concrete factories */
class LightFactory implements WidgetFactory {
  createButton() { return new LightButton(); }
  createCheckbox() { return new LightCheckbox(); }
}
class DarkFactory implements WidgetFactory {
  createButton() { return new DarkButton(); }
  createCheckbox() { return new DarkCheckbox(); }
}

export default function AbstractFactory() {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  const factory = useMemo<WidgetFactory>(() => {
    return theme === "light" ? new LightFactory() : new DarkFactory();
  }, [theme]);

  const button = factory.createButton().render();
  const checkbox = factory.createCheckbox().render();

  return (
    <section className="space-y-4">
      <header>
        <h2 className="text-xl font-bold">Abstract Factory</h2>
        <p className="text-gray-600">
          Produce families of related components (Button + Checkbox) for a chosen theme.
        </p>
      </header>

      <div className="flex items-center gap-3">
        <label className="font-medium">Theme:</label>
        <select
          value={theme}
          onChange={(e) => setTheme(e.target.value as "light" | "dark")}
          className="border rounded px-2 py-1"
        >
          <option value="light">Light</option>
          <option value="dark">Dark</option>
        </select>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="p-4 bg-white rounded shadow">
          <h3 className="font-semibold mb-2">Button</h3>
          <p>{button}</p>
        </div>
        <div className="p-4 bg-white rounded shadow">
          <h3 className="font-semibold mb-2">Checkbox</h3>
          <p>{checkbox}</p>
        </div>
      </div>
    </section>
  );
}
