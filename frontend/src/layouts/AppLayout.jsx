import { Outlet } from "react-router";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function AppLayout() {
  return (
    <div className="min-h-screen bg-slate-50 md:flex">
      <Sidebar />

      <div className="min-w-0 flex-1">
        <Navbar />

        <main className="p-5 md:p-8">
          <Outlet />
        </main>
      </div>
      <footer className="project-footer">
  Submitted by <strong>Aditi Tiwari</strong>
  <span> | </span>
  Roll No: <strong>2500320100076</strong>
</footer>
    </div>
  );
}

export default AppLayout;
