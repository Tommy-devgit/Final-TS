import { useState } from "react";

interface Shape {
  draw(): string;
}

class Circle implements Shape {
  draw() { return "⚪ Circle created!"; }
}
class Square implements Shape {
  draw() { return "⬜ Square created!"; }
}


class ShapeFactory {
  createShape(type: "circle" | "square"): Shape {
    if (type === "circle") return new Circle();
    if (type === "square") return new Square();
    throw new Error("Unknown shape");
  }
}

export default function FactoryMethod() {
  const [result, setResult] = useState("");
  const factory = new ShapeFactory();

  return (
    <section className="space-y-4">
      <header>
        <h2 className="text-xl font-bold">Factory Method</h2>
        <p className="text-gray-600">Create objects via a method; subclasses decide which class to instantiate.</p>
      </header>

      <div className="flex gap-3">
        <button
          className="px-3 py-2 bg-black text-white rounded"
          onClick={() => setResult(factory.createShape("circle").draw())}
        >
          Create Circle
        </button>
        <button
          className="px-3 py-2 bg-black text-white rounded"
          onClick={() => setResult(factory.createShape("square").draw())}
        >
          Create Square
        </button>
      </div>

      <div className="p-4 rounded bg-white shadow">
        <p className="text-lg">{result || "← Choose a shape"}</p>
      </div>
    </section>
  );
}
