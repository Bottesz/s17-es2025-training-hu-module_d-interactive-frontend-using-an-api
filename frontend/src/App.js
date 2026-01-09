import React from "react";
import { createBrowserRouter, RouterProvider, Navigate } from "react-router-dom";

import Layout from "./pages/Layout";
import LoginPage from "./pages/LoginPage";
import RegistrationPage from "./pages/RegistrationPage";
import Navigation from "./pages/Navigation"; 



import { AuthProvider } from "./contexts/AuthContext";
import { CoursesProvider } from "./contexts/CoursesContext";


const router = createBrowserRouter([
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/register",
    element: <RegistrationPage />,
  },
  {
    path: "/",
    element: (
      <>
        <Navigation />
        {}
      </>
    ),
    children: [
      {
        index: true,
        element: <Navigate to="/dashboard" replace />,
      },
     
    ],
  },
  {
    path: "*",
    element: <div>Az oldal nem található (404)</div>,
  },
]);

function App() {
  return (
    <AuthProvider>
      <CoursesProvider>
        
        <RouterProvider router={router} />
      </CoursesProvider>
    </AuthProvider>
  );
}

export default App;