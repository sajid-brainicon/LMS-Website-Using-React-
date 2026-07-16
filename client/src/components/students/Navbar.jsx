import React, { useContext } from "react";
import { assets } from "../../assets/assets";
import { Link, useLocation } from "react-router-dom";
import { useClerk, UserButton, useUser } from "@clerk/clerk-react";
import { AppContext } from "../../context/AppContext";

const Navbar = () => {
  const location = useLocation();
  const isCourseListPage = location.pathname.includes("/course-list");

  const { openSignIn } = useClerk();
  const { user } = useUser();
  const { navigate, isEducator } = useContext(AppContext);

  return (
            <div
        className={`fixed top-0 left-0 w-full z-50 flex items-center justify-between border-b border-gray-500/20 px-4 py-4 sm:px-10 md:px-14 lg:px-36 ${
            isCourseListPage ? "bg-white" : "bg-purple backdrop-blur-md"
        }`}
        >
      <Link to="/" className="flex items-center gap-2">
  <img src={assets.logo} alt="" className="h-9 w-auto" />
  <span className="text-xl font-semibold text-gray-800">Learny</span>
</Link>

      {/* desktop */}
      <div className="hidden items-center gap-5 text-gray-500 md:flex">
        <div className="flex items-center gap-5">
          {/* Outside the `user &&` guard on purpose — the FAQ answers the
              questions people have *before* they make an account. */}
          <Link to="/faq" className="hover:text-blue-600">
            FAQ
          </Link>

          {user && (
            <>
              <span aria-hidden>|</span>
              <button onClick={() => navigate("/educator")}>
                {isEducator ? "Educator Dashboard" : "Become Educator"}
              </button>
              <span aria-hidden>|</span>
              <Link to="/myenrollment">My Enrollment</Link>
            </>
          )}
        </div>

        {user ? (
          <UserButton />
        ) : (
          <button
            onClick={() => openSignIn()}
            className="rounded-full bg-blue-600 px-5 py-2 text-white"
          >
            Create Account
          </button>
        )}
      </div>

      {/* mobile */}
      <div className="flex items-center gap-2 text-gray-500 sm:gap-5 md:hidden">
        <div className="flex items-center gap-1 max-sm:text-xs sm:gap-2">
          <Link to="/faq">FAQ</Link>

          {user && (
            <>
              <span aria-hidden>|</span>
              <button onClick={() => navigate("/educator")}>
                {isEducator ? "Educator Dashboard" : "Become Educator"}
              </button>
              <span aria-hidden>|</span>
              <Link to="/myenrollment">My Enrollment</Link>
            </>
          )}
        </div>

        {user ? (
          <UserButton />
        ) : (
          <button onClick={() => openSignIn()}>
            <img src={assets.user_icon} alt="Sign in" className="w-6" />
          </button>
        )}
      </div>
    </div>
  );
};

export default Navbar;