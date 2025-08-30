import React from "react";

const Navbar = () => {
  return (
    <nav className="bg-slate-900 text-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo */}
          <div className="text-2xl font-extrabold tracking-tight">
            Pass<span className="text-cyan-400">Man</span>
          </div>

          {/* Links */}
          <ul className="hidden md:flex gap-8 text-lg font-medium">
            <li>
              <a className="hover:text-cyan-400 transition-colors" href="/">
                Home
              </a>
            </li>
            <li>
              <a className="hover:text-cyan-400 transition-colors" href="/about">
                About
              </a>
            </li>
            <li>
              <a className="hover:text-cyan-400 transition-colors" href="/contact">
                Contact
              </a>
            </li>
          </ul>

          {/* Mobile Menu Icon */}
          <div className="md:hidden">
            <button className="text-3xl">&#9776;</button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
