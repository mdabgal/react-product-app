import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Products from "./pages/products";
import { Toaster } from "react-hot-toast";

import { ThemeProvider } from "./context/ThemeContext";
import NotFound from "./pages/NotFound";


function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen transition-colors duration-300 bg-white text-black dark:bg-gray-900 dark:text-white">
        <Toaster position="top-right" />

        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="*" element={<NotFound />} />
          
        </Routes>

        <Footer />
      </div>
    </ThemeProvider>
  );
}

export default App;