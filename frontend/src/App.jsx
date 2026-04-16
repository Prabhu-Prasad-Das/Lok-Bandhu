import React from "react";
import { createBrowserRouter, RouterProvider, Navigate } from "react-router-dom";
import AppLayout from "./layout/AppLayout";

import LoginPage from "./pages/LoginPage"
import ProfilePage from "./pages/ProfilePage";
import LokSabha from "./pages/LokSabha";
import Dashboard from "./pages/Dashboard";
import Analysis from "./pages/Analysis";
import AdminManagement from "./pages/AdminManagement";


const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      { index: true, path: "/", element: <Navigate to="/login" replace /> },
      { path: "login", element: <LoginPage /> },
      { path: "analysis", element: <Analysis /> },
      { path: "profile", element: <ProfilePage /> },
      { path: "loksabha", element: <LokSabha /> },
      { path: "Dashboard", element: <Dashboard /> },
      { path: "admin-management", element: <AdminManagement /> },
    ],
  },  
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
