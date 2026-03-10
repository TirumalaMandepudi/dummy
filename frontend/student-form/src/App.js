import React, { useEffect, useState } from "react";
import LoginScreen from "./components/LoginScreen";
import StudentForm from "./components/StudentForm";
import AdminLogin from "./components/admin/AdminLogin";
import AdminDashboard from "./components/admin/AdminDashboard";
import Navbar from "./components/admin/Navbar";
import Sidebar from "./components/admin/Sidebar";

function getScreenFromPath(pathname) {
  if (pathname === "/admin" || pathname === "/admin-login") {
    return "admin-login";
  }

  if (pathname === "/admin/dashboard") {
    return "admin-dashboard";
  }

  if (pathname === "/student-form") {
    return "student-form";
  }

  return "login";
}

function getPathFromScreen(screen) {
  if (screen === "admin-login") {
    return "/admin";
  }

  if (screen === "admin-dashboard") {
    return "/admin/dashboard";
  }

  if (screen === "student-form") {
    return "/student-form";
  }

  return "/";
}

function App() {
  const [screen, setScreen] = useState(() =>
    getScreenFromPath(window.location.pathname)
  );

  useEffect(() => {
    function handlePopState() {
      setScreen(getScreenFromPath(window.location.pathname));
    }

    window.addEventListener("popstate", handlePopState);

    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    const targetPath = getPathFromScreen(screen);

    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, "", targetPath);
    }
  }, [screen]);

  if (screen === "student-form") {
    return <StudentForm />;
  }

  if (screen === "admin-login") {
    return (
      <AdminLogin
        onAdminLogin={() => setScreen("admin-dashboard")}
        onBack={() => setScreen("login")}
      />
    );
  }

  if (screen === "admin-dashboard") {
    return (
      <div className="layout">
        <Sidebar />

        <div className="main">
          <Navbar />
          <AdminDashboard />
        </div>
      </div>
    );
  }

  return (
    <LoginScreen onLoginSuccess={() => setScreen("student-form")} />
  );
}

export default App;
