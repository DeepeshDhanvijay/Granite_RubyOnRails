import React from "react";

import classnames from "classnames";
import { Link, useLocation } from "react-router-dom";

import GraniteLogo from "./GraniteLogo";

const NavBar = () => {
  const location = useLocation();

  return (
    <header className="sticky top-0 z-20 w-full border-b border-white/20 bg-white/70 backdrop-blur-md transition-all duration-300">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex h-20 items-center justify-between">
          <div className="w-max flex-shrink-0">
            <Link
              className="flex items-center gap-2 transition-transform hover:scale-105"
              to="/dashboard"
            >
              <GraniteLogo className="h-10 w-auto" />
              <span className="bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-xl font-bold text-transparent">
                Granite
              </span>
            </Link>
          </div>
          <div className="flex items-center gap-x-4">
            <Link
              to="/dashboard"
              className={classnames(
                "rounded-xl px-4 py-2 text-sm font-semibold transition-all duration-200",
                {
                  "bg-primary-50 text-primary-600":
                    location.pathname === "/dashboard",
                  "text-gray-600 hover:bg-gray-50 hover:text-primary-600":
                    location.pathname !== "/dashboard",
                }
              )}
            >
              Todos
            </Link>
            <Link
              className="modern-button bg-gradient-to-r from-primary-600 to-primary-700 text-white shadow-soft hover:from-primary-700 hover:to-primary-800"
              to="/tasks/create"
            >
              <span className="flex items-center gap-2">
                <i className="ri-add-line text-lg" />
                Add Task
              </span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default NavBar;
