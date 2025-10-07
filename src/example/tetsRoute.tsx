import React from "react";
import { BrowserRouter, Routes, Route, Outlet, Link } from "react-router";

// Komponen Layout umum
function MainLayout() {
  return (
    <div>
      <header>
        <h1>My App</h1>
        <nav>
          <Link to="/">Home</Link> |{" "}
          <Link to="/about">About</Link> |{" "}
          <Link to="/dashboard">Dashboard</Link>
        </nav>
        <hr />
      </header>

      <main>
        <Outlet /> {/* Rute anak akan muncul di sini */}
      </main>

      <footer>
        <hr />
        <p>Footer My App</p>
      </footer>
    </div>
  );
}

// Komponen halaman
function Home() {
  return <h2>Home Page</h2>;
}
function About() {
  return <h2>About Page</h2>;
}
function DashboardLayout() {
  return (
    <div>
      <h2>Dashboard</h2>
      <nav>
        <Link to="profile">Profile</Link> |{" "}
        <Link to="settings">Settings</Link>
      </nav>
      <Outlet />
    </div>
  );
}
function Profile() {
  return <h3>Profile Page</h3>;
}
function Settings() {
  return <h3>Settings Page</h3>;
}
function NotFound() {
  return <h2>404 — Not Found</h2>;
}

// App dengan layout route
function TestRoute() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Layout route tanpa path: akan membungkus semua child routes di bawahnya */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />

          {/* Nested route dengan layout khusus Dashboard */}
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<Profile />} />              {/* default child */}
            <Route path="profile" element={<Profile />} />
            <Route path="settings" element={<Settings />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default TestRoute;
