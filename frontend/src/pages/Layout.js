import React from "react";
import Navigation from "./Navigation";
import { Outlet } from "react-router";

export default function Layout() {
  return (
    <div className="layout-container">
      <Navigation />
      <main className="p-4">
        <Outlet />
      </main>
    </div>
  );
}