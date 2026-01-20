import React from "react";
import { createBrowserRouter, RouterProvider, Navigate } from "react-router-dom";
import './App.css';

import Layout from "./pages/Layout";
import LoginPage from "./pages/LoginPage";
import RegistrationPage from "./pages/RegistrationPage";
import MentorsPage from "./pages/MentorsPage";
import DashboardPage from "./pages/DashboardPage";
import CoursesPage from "./pages/CoursesPage";
import CourseDetailsPage from "./pages/CourseDetailsPage";
import NoPage from "./pages/NoPage";


import { AuthProvider } from "./contexts/AuthContext";
import { KurzusProvider } from "./contexts/CoursesContext";
import { MentorProvider } from "./contexts/MentorContext";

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
    element: <Layout />, 
    children: [
      {
        index: true,
        element: <Navigate to="/dashboard" replace />,
      },
      {
        path: "dashboard",
        element: <DashboardPage />,
      },
      {
        path: "mentors",
        element: <MentorsPage />,
      },
      {
        path: "courses",
        children: [
          {
            index: true,
            element: <CoursesPage />,
          },
          {
            path: ":id",
            element: <CourseDetailsPage />,
          },
        ],
      },
    ],
  },
  {
    path: "*",
    element: <NoPage />,
  },
]);

function App() {
  return (
    <AuthProvider>
      <KurzusProvider> 
        <MentorProvider>
          <RouterProvider router={router} />
        </MentorProvider>
      </KurzusProvider>
    </AuthProvider>
  );
}

export default App;