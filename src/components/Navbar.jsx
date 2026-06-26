

import { useState } from "react";
import { Link } from "react-router-dom";
import { HiOutlineBuildingStorefront } from "react-icons/hi2";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { FiSun, FiMoon } from "react-icons/fi";

import { useTheme } from "../context/ThemeContext";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

 
  const { theme, toggleTheme } = useTheme();

  return (
    <>
   
      <div className="bg-purple-600 py-2 text-center text-sm font-medium text-white">
        Product Explorer | Modern Shopping UI 
      </div>

    
      <nav className="sticky top-0 z-50 border-b bg-white dark:bg-gray-900 dark:border-gray-700 shadow-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        
          <Link to="/" className="flex items-center gap-3">
            <div className="rounded-xl bg-purple-100 p-2">
              <HiOutlineBuildingStorefront className="text-3xl text-purple-600" />
            </div>

            <div>
              <h1 className="text-xl font-bold text-gray-800 dark:text-white">
                Product Explorer
              </h1>
              <p className="text-xs text-gray-500 dark:text-gray-300">
                Modern Shopping UI 
              </p>
            </div>
          </Link>

         
          <ul className="hidden md:flex items-center gap-8 font-medium text-gray-700 dark:text-gray-200">

            <li>
              <Link to="/" className="hover:text-purple-600">
                Home
              </Link>
            </li>

            <li>
              <Link to="/products" className="hover:text-purple-600">
                Products
              </Link>
            </li>
        
          </ul>

          
          <div className="flex items-center gap-3">

            
            <button
              onClick={toggleTheme}
              className="hidden md:flex items-center gap-2 rounded-lg border px-3 py-2 dark:border-gray-600"
            >
              {theme === "light" ? (
                <>
                  <FiMoon /> Dark
                </>
              ) : (
                <>
                  <FiSun /> Light
                </>
              )}
            </button>

       
            <Link
              to="/products"
              className="hidden md:block rounded-lg bg-purple-600 px-5 py-2 font-medium text-white hover:bg-purple-700"
            >
              Explore
            </Link>

           
            <button
              className="text-3xl md:hidden"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <HiX /> : <HiMenuAlt3 />}
            </button>
          </div>
        </div>

       
        {menuOpen && (
          <div className="border-t bg-white dark:bg-gray-900 md:hidden">
            <ul className="space-y-4 p-6 font-medium">

              <li>
                <Link
                  to="/"
                  onClick={() => setMenuOpen(false)}
                  className="block"
                >
                  Home
                </Link>
              </li>

              <li>
                <Link
                  to="/products"
                  onClick={() => setMenuOpen(false)}
                  className="block"
                >
                  Products
                </Link>
              </li>

           
              <li>
                <button
                  onClick={toggleTheme}
                  className="flex items-center gap-2"
                >
                  {theme === "light" ? (
                    <>
                      <FiMoon /> Dark Mode
                    </>
                  ) : (
                    <>
                      <FiSun /> Light Mode
                    </>
                  )}
                </button>
              </li>

              <li>
                <Link
                  to="/products"
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-lg bg-purple-600 py-3 text-center text-white"
                >
                  Explore Products
                </Link>
              </li>
            </ul>
          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;