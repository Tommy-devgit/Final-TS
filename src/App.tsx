import { Link, Route, Routes, useLocation } from "react-router-dom";
import FactoryMethod from "./patterns/creational/FactoryMethod";
import AbstractFactory from "./patterns/creational/AbstractFactory";
import Builder from "./patterns/creational/Builder";
import Prototype from "./patterns/creational/Prototype";
import SingletonDemo from "./patterns/creational/Singleton";

export default function App() {
  const { pathname } = useLocation();
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <nav className="bg-black text-white px-4 py-3 flex items-center gap-4">
        <h1 className="font-semibold">
          <Link to="/">
            Creational Patterns
          </Link>
        </h1>
        <div className="flex gap-3 text-sm">
          <Link className={linkClass(pathname, "/factory")} to="/factory">Factory Method</Link>
          <Link className={linkClass(pathname, "/abstract-factory")} to="/abstract-factory">Abstract Factory</Link>
          <Link className={linkClass(pathname, "/builder")} to="/builder">Builder</Link>
          <Link className={linkClass(pathname, "/prototype")} to="/prototype">Prototype</Link>
          <Link className={linkClass(pathname, "/singleton")} to="/singleton">Singleton</Link>
        </div>
      </nav>

      <main className="p-6 max-w-5xl mx-auto">
        <Routes>
          <Route path="/" element={<Intro />} />
          <Route path="/factory" element={<FactoryMethod />} />
          <Route path="/abstract-factory" element={<AbstractFactory />} />
          <Route path="/builder" element={<Builder />} />
          <Route path="/prototype" element={<Prototype />} />
          <Route path="/singleton" element={<SingletonDemo />} />
        </Routes>
      </main>
    </div>
  );
}

function Intro() {
  return (
    <div className="space-y-2 text-center">
      <h2 className="text-9xl font-bold">Welcome</h2>
      <p className="text-gray-400">Select a pattern in the navbar to try it interactively.</p>
    </div>
  );
}

function linkClass(pathname: string, to: string) {
  const active = pathname === to;
  return `px-2 py-1 rounded ${active ? "bg-white/20" : "hover:bg-white/10"}`;
}
