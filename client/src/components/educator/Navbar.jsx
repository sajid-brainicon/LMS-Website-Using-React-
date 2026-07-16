import React from "react";
import { Link } from "react-router-dom";
import { assets, dummyEducatorData } from "../../assets/assets";

const Navbar = () => {

  const educator = dummyEducatorData;

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between border-b border-gray-500/20 bg-white px-4 py-3 md:px-8">
      <Link to="/" className="flex items-center gap-2">
        <img src={assets.logo} alt="" className="h-9 w-auto" />
        <span className="text-xl font-semibold text-gray-800">Learny</span>
      </Link>

      <div className="flex items-center gap-3 text-gray-500">
        <p className="hidden sm:block">Hi! {educator.name}</p>
        <img
          src={educator.imageUrl}
          alt=""
          className="h-8 w-8 rounded-full object-cover"
        />
      </div>
    </header>
  );
};

export default Navbar;