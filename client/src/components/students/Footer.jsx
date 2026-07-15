import React from "react";
import { assets } from "../../assets/assets";

const Footer = () => {
  return (
    <footer className="w-full bg-[#111827] text-gray-300 mt-18">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 py-12">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

         
          <div>
            <img
              src={assets.logo_dark}
              alt="Edemy Logo"
              className="h-8 mb-6"
            />

            <p className="text-sm leading-8 text-gray-400 max-w-sm">
              Lorem Ipsum is simply dummy text of the printing and
              typesetting industry. Lorem Ipsum has been the industry's
              standard dummy text.
            </p>
          </div>

        
          <div>
            <h3 className="text-white font-semibold text-lg mb-6">
              Company
            </h3>

            <ul className="space-y-4 text-sm text-gray-400">
              <li>
                <a href="#" className="hover:text-white transition">
                  Home
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-white transition">
                  About us
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-white transition">
                  Contact us
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-white transition">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>

       
          <div>
            <h3 className="text-white font-semibold text-lg mb-6">
              Subscribe to our newsletter
            </h3>

            <p className="text-sm text-gray-400 leading-7 mb-6">
              The latest news, articles, and resources, sent to your inbox
              weekly.
            </p>

            <form className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 bg-[#1F2937] border border-gray-700 rounded-md px-4 py-3 text-sm text-white outline-none focus:border-blue-500"
              />

              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md transition"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

   
        <div className="border-t border-gray-700 mt-3 pt-3 text-center">
          <p className="text-sm text-gray-500">
            Copyright 2024 © Edemy. All Right Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;