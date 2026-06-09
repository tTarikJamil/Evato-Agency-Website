import React from "react";
import { Link, NavLink } from "react-router";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
  };

  const navLinkClass = ({ isActive }) =>
    isActive
      ? "text-indigo-600 bg-indigo-50 px-3 py-2 rounded-md font-medium"
      : "text-gray-600 hover:text-gray-900 hover:bg-gray-50 px-3 py-2 rounded-md font-medium";

  return (
    <div className="navbar max-w-screen-2xl container mx-auto bg-white px-5">
      {/* Navbar Start */}
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </div>

          {/* Mobile Menu */}
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-10 mt-3 w-52 p-2 shadow"
          >
            <li>
              <NavLink to="/" className={navLinkClass}>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/services" className={navLinkClass}>
                Services
              </NavLink>
            </li>
            <li>
              <NavLink to="/blogs" className={navLinkClass}>
                Blogs
              </NavLink>
            </li>

            <li>
              <details>
                <summary>Categories</summary>
                <ul className="p-2">
                  <li>
                    <NavLink to="/webdesign" className={navLinkClass}>
                      Web Design
                    </NavLink>
                  </li>
                  <li>
                    <NavLink to="/appdevelopment" className={navLinkClass}>
                      App Development
                    </NavLink>
                  </li>
                  <li>
                    <NavLink to="/uiuxdesign" className={navLinkClass}>
                      UI/UX Design
                    </NavLink>
                  </li>
                  <li>
                    <NavLink to="/digitalmarketing" className={navLinkClass}>
                      Digital Marketing
                    </NavLink>
                  </li>
                </ul>
              </details>
            </li>
          </ul>
        </div>

        <Link to="/" className="text-xl font-bold flex items-center">
          <img src="/logo.png" alt="Logo" className="w-8 h-8" />
          <span className="ml-2 text-[#697077] hidden sm:block">
            envato
          </span>
        </Link>
      </div>

      {/* Desktop Menu */}
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          <li>
            <NavLink to="/" className={navLinkClass}>
              Home
            </NavLink>
          </li>

          <li>
            <NavLink to="/services" className={navLinkClass}>
              Services
            </NavLink>
          </li>

          <li>
            <NavLink to="/blogs" className={navLinkClass}>
              Blogs
            </NavLink>
          </li>

          <li>
            <details>
              <summary>Categories</summary>
              <ul className="p-2 z-50 bg-white rounded-box shadow">
                <li>
                  <NavLink to="/webdesign" className={navLinkClass}>
                    Web Design
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/appdevelopment" className={navLinkClass}>
                    App Development
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/uiuxdesign" className={navLinkClass}>
                    UI/UX Design
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/digitalmarketing" className={navLinkClass}>
                    Digital Marketing
                  </NavLink>
                </li>
              </ul>
            </details>
          </li>
        </ul>
      </div>

      {/* Navbar End */}
      <div className="navbar-end space-x-4">
        {user ? (
          <>
            <Link
              to="/dashboard"
              className="btn btn-outline btn-primary px-8 hidden sm:flex"
            >
              Dashboard
            </Link>

            <button
              onClick={handleLogout}
              className="btn btn-primary px-8"
            >
              Log Out
            </button>
          </>
        ) : (
          <>
            <Link
              to="/login"
              className="btn btn-outline btn-primary px-8 hidden sm:flex"
            >
              Log In
            </Link>

            <Link
              to="/pricing"
              className="btn btn-primary px-8"
            >
              Start Free Trial
            </Link>
          </>
        )}
      </div>
    </div>
  );
};

export default Navbar;