import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <div className="relative">
    <nav className="fixed top-0 left-0 right-0 bg-white z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Desktop Logo */}
          <div className="hidden lg:flex flex-shrink-0">
            <Link to="/" className="text-2xl font-bold">
              <img src="./images/image.png" alt="logo" className="h-10 w-auto" />
            </Link>
          </div>
          
          {/* Tablet/Mobile Logo */}
          <div className="lg:hidden flex-shrink-0">
            <Link to="/" className="text-2xl font-bold">
              <img src="./images/logo.png" alt="mobile-logo" className="h-8 w-auto" />
            </Link>
          </div>

          {/* Desktop/Tablet Navigation */}
          <div className="hidden lg:block">
            <div className="ml-6 flex items-baseline space-x-4 lg:space-x-6">
              <Link to="/service" className="text-[rgba(32,48,96,255)] text-sm font-medium">
                SERVICE
              </Link>
              <Link to="/use-case" className="text-[rgba(32,48,96,255)]  px-3 py-2 text-sm font-medium">
                USE CASE
              </Link>
              <Link to="/price" className="text-[rgba(32,48,96,255)] px-3 py-2 text-sm font-medium">
                PRICE
              </Link>
              <Link to="/blog" className="text-[rgba(32,48,96,255)]  px-3 py-2 text-sm font-medium">
                BLOG
              </Link>
              <Link 
                to="/contact" 
                className="ml-6 bg-[rgba(32,48,96,255)] text-white hover:bg-blue-700  px-4 py-2 rounded-md text-sm font-medium transition-colors"
              >
                お問い合わせ
              </Link>
            </div>
          </div>

          {/* Tablet/Mobile menu button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={toggleMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-black hover:text-white  "
            >
              <svg
                className={`${isMenuOpen ? 'hidden' : 'block'} h-6 w-6`}
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              <svg
                className={`${isMenuOpen ? 'block' : 'hidden'} h-12 w-12 text-white bg-[#203060] rounded-md`}
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Tablet/Mobile menu */}
      <div className={`${isMenuOpen ? 'block' : 'hidden'} lg:hidden fixed top-16 left-0 right-0 bottom-0 bg-[rgba(32,48,96,255)] z-[49]`}>
        <div className="px-4 pt-2 pb-5 space-y-1">
          <Link 
            to="/service" 
            className="text-white ml-8 block px-3 py-4 text-base font-medium"
          >
            SERVICE
          </Link>
          <Link 
            to="/use-case" 
            className="text-white ml-8  block px-3 py-4 text-base font-medium"
          >
            USE CASE
          </Link>
          <Link 
            to="/price" 
            className="text-white ml-8 block px-3 py-4 text-base font-medium"
          >
            PRICE
          </Link>
          <Link 
            to="/blog" 
            className="text-white ml-8 block px-3 py-4 text-base font-medium"
          >
            BLOG
          </Link>
          <Link 
            to="/contact" 
            className="text-white ml-8 block px-3 py-4 text-base font-medium"
          >
            CONTACT
          </Link>
        </div>
      </div>
    </nav>
    
    
    </div>
  );
};

export default Navbar;