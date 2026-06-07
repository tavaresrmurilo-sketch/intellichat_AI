import { useState } from "react";
import { navigationData } from "@/data/intellichat";

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 glass-effect shadow-lg">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <a href="#home" className="flex items-center space-x-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-primary-500 to-secondary-500 flex items-center justify-center">
              <i className="fas fa-brain text-white text-xl" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">IntelliChat AI</h1>
              <p className="text-xs text-gray-500">Powered by <span className="font-semibold text-primary-600">Nexus</span></p>
            </div>
          </a>

          <ul className="hidden md:flex items-center space-x-8">
            {navigationData.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="flex items-center text-gray-700 hover:text-primary-600 transition-colors font-medium">
                  <i className={`${item.icon} mr-2`} />
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden md:flex items-center space-x-4">
            <button className="px-4 py-2 text-primary-600 font-medium hover:text-primary-700 transition-colors">Entrar</button>
            <a href="#pricing" className="px-6 py-2 bg-gradient-to-r from-primary-500 to-secondary-500 text-white font-semibold rounded-full hover:opacity-90 transition-all transform hover:scale-105 shadow-lg">Premium</a>
          </div>

          <button onClick={() => setOpen((v) => !v)} className="md:hidden p-2" aria-label="Menu">
            <i className={`fas ${open ? "fa-times" : "fa-bars"} text-xl text-gray-700`} />
          </button>
        </div>

        {open && (
          <div className="md:hidden mt-4 pt-4 border-t border-gray-200">
            <ul className="space-y-3">
              {navigationData.map((item) => (
                <li key={item.href}>
                  <a href={item.href} onClick={() => setOpen(false)} className="flex items-center text-gray-700 hover:text-primary-600 transition-colors font-medium">
                    <i className={`${item.icon} mr-2`} />
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}