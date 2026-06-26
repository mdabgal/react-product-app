
import { Link } from "react-router-dom";
import { FaFacebookF, FaGithub, FaTwitter, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer
      id="footer"
      className="bg-gray-100 text-gray-700 dark:bg-gray-900 dark:text-gray-300 mt-20"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-12 md:grid-cols-3">

      
        <div>
          <h2 className="text-2xl font-bold text-purple-600">
            Product Explorer
          </h2>
          <p className="mt-3 text-sm leading-6">
            A modern React product catalog built with Fake Store API.
            Search, filter, and explore products easily.
          </p>
        </div>

       
        <div>
          <h3 className="mb-4 text-lg font-semibold">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/" className="hover:text-purple-500">
                Home
              </Link>
            </li>
            <li>
              <Link to="/products" className="hover:text-purple-500">
                Products
              </Link>
            </li>
            
          </ul>
        </div>

       
        <div>
          <h3 className="mb-4 text-lg font-semibold">Follow Us</h3>

          <div className="flex gap-4 text-xl">
            <a href="#" className="hover:text-purple-600">
              <FaFacebookF />
            </a>
            <a href="#" className="hover:text-purple-600">
              <FaGithub />
            </a>
            <a href="#" className="hover:text-purple-600">
              <FaTwitter />
            </a>
            <a href="#" className="hover:text-purple-600">
              <FaInstagram />
            </a>
          </div>

          <p className="mt-5 text-xs text-gray-500">
            Built with React + Tailwind
          </p>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-200 py-4 text-center text-sm dark:border-gray-700">
        © {new Date().getFullYear()} Product Explorer. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;