import React, { useState } from "react";
import { NavLink } from "react-router-dom";

export default function Navbar(props) {
  const [search, setSearch] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);

  function postSearch(e) {
    e.preventDefault();
    props.changeSearch(search);
    setSearch("");
  }

  // Styling helper for smooth scaling and active states on links
  const navLinkClass = ({ isActive }) =>
    `px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 transform hover:scale-105 active:scale-95 ${
      isActive
        ? "text-white bg-lime-500/30 shadow-md border border-lime-400/40"
        : "text-gray-200 hover:text-lime-300 hover:bg-white/10"
    }`;

  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-purple-900 via-indigo-900 to-slate-900 shadow-2xl border-b border-purple-800/40 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo with hover/active animations */}
          <div className="flex items-center">
            <NavLink
              to="/"
              onClick={() => props.changeSearch("")}
              className="text-2xl font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-lime-400 to-cyan-300 transition-transform duration-300 transform hover:scale-110 active:scale-95"
            >
              NewsApp
            </NavLink>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center space-x-1">
            <NavLink
              to="/all"
              className={navLinkClass}
              onClick={() => props.changeSearch("")}
            >
              All
            </NavLink>
            <NavLink
              to="/politics"
              className={navLinkClass}
              onClick={() => props.changeSearch("")}
            >
              Politics
            </NavLink>
            <NavLink
              to="/crime"
              className={navLinkClass}
              onClick={() => props.changeSearch("")}
            >
              Crime
            </NavLink>
            <NavLink
              to="/education"
              className={navLinkClass}
              onClick={() => props.changeSearch("")}
            >
              Education
            </NavLink>
            <NavLink
              to="/entertainment"
              className={navLinkClass}
              onClick={() => props.changeSearch("")}
            >
              Entertainment
            </NavLink>
            <NavLink
              to="/science"
              className={navLinkClass}
              onClick={() => props.changeSearch("")}
            >
              Science
            </NavLink>
            <NavLink
              to="/technology"
              className={navLinkClass}
              onClick={() => props.changeSearch("")}
            >
              Technology
            </NavLink>

            {/* Others Dropdown */}
            <div className="relative">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="px-3 py-2 rounded-lg text-sm font-medium text-gray-200 hover:text-lime-300 hover:bg-white/10 transition-all duration-300 transform hover:scale-105 active:scale-95 flex items-center focus:outline-none"
              >
                Others{" "}
                <svg
                  className="w-4 h-4 ml-1 transition-transform duration-200"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M19 9l-7 7-7-7"
                  ></path>
                </svg>
              </button>
              {dropdownOpen && (
                <div className="absolute left-0 mt-2 w-44 rounded-xl shadow-2xl bg-slate-900 border border-purple-800/60 py-2 z-50 animate-fadeIn">
                  <NavLink
                    to="/sports"
                    className="block px-4 py-2 text-sm text-gray-200 hover:bg-lime-500 hover:text-slate-950 font-medium transition-colors"
                    onClick={() => {
                      props.changeSearch("");
                      setDropdownOpen(false);
                    }}
                  >
                    Sports
                  </NavLink>
                  <NavLink
                    to="/cricket"
                    className="block px-4 py-2 text-sm text-gray-200 hover:bg-lime-500 hover:text-slate-950 font-medium transition-colors"
                    onClick={() => {
                      props.changeSearch("");
                      setDropdownOpen(false);
                    }}
                  >
                    Cricket
                  </NavLink>
                  <NavLink
                    to="/olympics"
                    className="block px-4 py-2 text-sm text-gray-200 hover:bg-lime-500 hover:text-slate-950 font-medium transition-colors"
                    onClick={() => {
                      props.changeSearch("");
                      setDropdownOpen(false);
                    }}
                  >
                    Olympics
                  </NavLink>
                  <NavLink
                    to="/health"
                    className="block px-4 py-2 text-sm text-gray-200 hover:bg-lime-500 hover:text-slate-950 font-medium transition-colors"
                    onClick={() => {
                      props.changeSearch("");
                      setDropdownOpen(false);
                    }}
                  >
                    Health
                  </NavLink>
                  <NavLink
                    to="/wealth"
                    className="block px-4 py-2 text-sm text-gray-200 hover:bg-lime-500 hover:text-slate-950 font-medium transition-colors"
                    onClick={() => {
                      props.changeSearch("");
                      setDropdownOpen(false);
                    }}
                  >
                    Wealth
                  </NavLink>
                  <NavLink
                    to="/world"
                    className="block px-4 py-2 text-sm text-gray-200 hover:bg-lime-500 hover:text-slate-950 font-medium transition-colors"
                    onClick={() => {
                      props.changeSearch("");
                      setDropdownOpen(false);
                    }}
                  >
                    World
                  </NavLink>
                  <NavLink
                    to="/jokes"
                    className="block px-4 py-2 text-sm text-gray-200 hover:bg-lime-500 hover:text-slate-950 font-medium transition-colors"
                    onClick={() => {
                      props.changeSearch("");
                      setDropdownOpen(false);
                    }}
                  >
                    Jokes
                  </NavLink>
                </div>
              )}
            </div>

            {/* Language Dropdown */}
            <div className="relative">
              <button
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                className="px-3 py-2 rounded-lg text-sm font-medium text-gray-200 hover:text-lime-300 hover:bg-white/10 transition-all duration-300 transform hover:scale-105 active:scale-95 flex items-center focus:outline-none"
              >
                Language{" "}
                <svg
                  className="w-4 h-4 ml-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M19 9l-7 7-7-7"
                  ></path>
                </svg>
              </button>
              {langDropdownOpen && (
                <div className="absolute left-0 mt-2 w-32 rounded-xl shadow-2xl bg-slate-900 border border-purple-800/60 py-2 z-50">
                  <button
                    onClick={() => {
                      props.changeLanguage("hi");
                      setLangDropdownOpen(false);
                    }}
                    className="w-full text-left px-4 py-2 text-sm text-gray-200 hover:bg-lime-500 hover:text-slate-950 font-medium transition-colors"
                  >
                    Hindi
                  </button>
                  <button
                    onClick={() => {
                      props.changeLanguage("en");
                      setLangDropdownOpen(false);
                    }}
                    className="w-full text-left px-4 py-2 text-sm text-gray-200 hover:bg-lime-500 hover:text-slate-950 font-medium transition-colors"
                  >
                    English
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Search Form */}
          <div className="hidden lg:flex items-center">
            <form onSubmit={postSearch} className="flex items-center space-x-2">
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search..."
                className="px-3 py-1.5 text-sm rounded-lg bg-slate-800/80 text-white border border-slate-700 focus:outline-none focus:ring-2 focus:ring-lime-400 placeholder-gray-400 transition-all"
              />
              <button
                type="submit"
                className="px-4 py-1.5 text-sm font-semibold rounded-lg bg-gradient-to-r from-lime-500 to-emerald-500 text-slate-950 shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 hover:shadow-lime-500/30"
              >
                Search
              </button>
            </form>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-200 hover:text-lime-400 focus:outline-none p-1 transition-transform transform active:scale-90"
            >
              <svg
                className="h-7 w-7"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="lg:hidden px-4 pt-3 pb-5 space-y-2 bg-slate-950 border-t border-purple-900 shadow-xl">
          <NavLink
            to="/all"
            className="block px-3 py-2 rounded-lg text-base font-medium text-gray-200 hover:bg-lime-500 hover:text-slate-950 transition-colors"
            onClick={() => {
              props.changeSearch("");
              setIsOpen(false);
            }}
          >
            All
          </NavLink>
          <NavLink
            to="/politics"
            className="block px-3 py-2 rounded-lg text-base font-medium text-gray-200 hover:bg-lime-500 hover:text-slate-950 transition-colors"
            onClick={() => {
              props.changeSearch("");
              setIsOpen(false);
            }}
          >
            Politics
          </NavLink>
          <NavLink
            to="/crime"
            className="block px-3 py-2 rounded-lg text-base font-medium text-gray-200 hover:bg-lime-500 hover:text-slate-950 transition-colors"
            onClick={() => {
              props.changeSearch("");
              setIsOpen(false);
            }}
          >
            Crime
          </NavLink>
          <NavLink
            to="/education"
            className="block px-3 py-2 rounded-lg text-base font-medium text-gray-200 hover:bg-lime-500 hover:text-slate-950 transition-colors"
            onClick={() => {
              props.changeSearch("");
              setIsOpen(false);
            }}
          >
            Education
          </NavLink>
          <NavLink
            to="/entertainment"
            className="block px-3 py-2 rounded-lg text-base font-medium text-gray-200 hover:bg-lime-500 hover:text-slate-950 transition-colors"
            onClick={() => {
              props.changeSearch("");
              setIsOpen(false);
            }}
          >
            Entertainment
          </NavLink>
          <NavLink
            to="/science"
            className="block px-3 py-2 rounded-lg text-base font-medium text-gray-200 hover:bg-lime-500 hover:text-slate-950 transition-colors"
            onClick={() => {
              props.changeSearch("");
              setIsOpen(false);
            }}
          >
            Science
          </NavLink>
          <NavLink
            to="/technology"
            className="block px-3 py-2 rounded-lg text-base font-medium text-gray-200 hover:bg-lime-500 hover:text-slate-950 transition-colors"
            onClick={() => {
              props.changeSearch("");
              setIsOpen(false);
            }}
          >
            Technology
          </NavLink>
          <NavLink
            to="/sports"
            className="block px-3 py-2 rounded-lg text-base font-medium text-gray-200 hover:bg-lime-500 hover:text-slate-950 transition-colors"
            onClick={() => {
              props.changeSearch("");
              setIsOpen(false);
            }}
          >
            Sports
          </NavLink>
          <NavLink
            to="/cricket"
            className="block px-3 py-2 rounded-lg text-base font-medium text-gray-200 hover:bg-lime-500 hover:text-slate-950 transition-colors"
            onClick={() => {
              props.changeSearch("");
              setIsOpen(false);
            }}
          >
            Cricket
          </NavLink>

          <div className="pt-3 border-t border-slate-800 flex justify-between items-center">
            <span className="text-sm text-gray-400 font-medium">Language:</span>
            <div className="space-x-2">
              <button
                onClick={() => {
                  props.changeLanguage("hi");
                  setIsOpen(false);
                }}
                className="px-3 py-1 text-xs font-semibold bg-lime-500 text-slate-950 rounded-md transition-transform active:scale-95"
              >
                Hindi
              </button>
              <button
                onClick={() => {
                  props.changeLanguage("en");
                  setIsOpen(false);
                }}
                className="px-3 py-1 text-xs font-semibold bg-lime-500 text-slate-950 rounded-md transition-transform active:scale-95"
              >
                English
              </button>
            </div>
          </div>

          <form
            onSubmit={(e) => {
              postSearch(e);
              setIsOpen(false);
            }}
            className="mt-3 flex space-x-2"
          >
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search news..."
              className="w-full px-3 py-2 text-sm rounded-lg bg-slate-900 text-white border border-slate-700"
            />
            <button
              type="submit"
              className="px-4 py-2 text-sm font-semibold bg-gradient-to-r from-lime-500 to-emerald-500 text-slate-950 rounded-lg transition-transform active:scale-95"
            >
              Go
            </button>
          </form>
        </div>
      )}
    </nav>
  );
}
