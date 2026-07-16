import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../../components/educator/Navbar";
import Sidebar from "../../components/educator/Sidebar";

/**
 * Layout shell for every /educator/* route.
 * Renders the chrome once; <Outlet /> swaps the page underneath it.
 */
const Educator = () => {
  return (
    <div className="min-h-screen bg-white text-default">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Educator;