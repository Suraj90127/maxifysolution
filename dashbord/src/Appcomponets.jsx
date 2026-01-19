// AppComponent.jsx

import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import "./App.css";

import Sidebar from "./componets/Sidebar";
import Navbar from "./componets/Navbar";

import Login from "./componets/Login";
import Forget from "./componets/Forget";

import Dashboard from "./pages/Dashboard";
import AllBlogs from "./pages/Blogs/AllBlogs";
import CreateBlog from "./pages/Blogs/CreateBlog";
import EditBlog from "./pages/Blogs/EditBlogs";


import PrivateRoute from "./store/PrivateRoute";
import ActiveUsers from "./pages/ActiveUsers";
import Contacts from "./pages/Contacts";

function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
        <main className="flex-1 overflow-y-auto p-4 bg-gray-50">
          <Routes>
            {/* Protected routes wrapper */}
            <Route element={<PrivateRoute />}>
              <Route index element={<Dashboard />} />

              <Route path="blogs/all" element={<AllBlogs />} />
              <Route path="blogs/create" element={<CreateBlog />} />
              <Route path="blogs/edit/:id" element={<EditBlog />} />
              <Route path="users/active" element={<ActiveUsers />} />
              <Route path="contactUs" element={<Contacts />} />



              {/* Course Content */}


              {/* 404 */}
              <Route
                path="*"
                element={
                  <div className="p-8">
                    <h1 className="text-2xl font-bold">404 - Page Not Found</h1>
                  </div>
                }
              />
            </Route>
          </Routes>
        </main>
      </div>
    </div>
  );
}

function AppComponent() {
  return (
    <Routes>
      {/* Public login routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/forget" element={<Forget />} />

      {/* All private routes inside layout */}
      <Route path="/*" element={<Layout />} />
    </Routes>
  );
}

export default AppComponent;
