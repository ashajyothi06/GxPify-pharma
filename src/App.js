// src/App.js
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Homepage from "./pages/homepage";
import About from "./pages/About";
import Contact from "./pages/Contact";
import GMPService from "./pages/services/GMPService";
import GCPService from "./pages/services/GCPService";
import GDPService from "./pages/services/GDPService";
import GPVPService from "./pages/services/GPVPService";
import GLPService from "./pages/services/GLPService";
import SectionCircle from "./components/SectionCircle";
import TestimonialsSection from "./components/TestimonialSection";


// Removed login, register imports
// import Login from "./pages/Login";
// import Register from "./pages/Register";

// Removed jobs imports
// import Jobs from "./pages/Jobs";
// import JobDetail from "./pages/JobDetail";

// Removed dashboard import
// import Dashboard from "./pages/Dashboard";

// Admin pages
import Admin from "./pages/Admin";
import AdminJobs from "./pages/AdminJobs";
import AdminJobForm from "./pages/AdminJobForm";
import AdminApplications from "./pages/AdminApplications";


/* ---------------- JWT helpers ---------------- */
const getToken = () => localStorage.getItem("token") || "";

function parseJwt(token) {
  try {
    const base64Url = token.split(".")[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split("")
        .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
        .join("")
    );
    return JSON.parse(jsonPayload);
  } catch {
    return null;
  }
}

function isAuthed() {
  const t = getToken();
  if (!t) return false;
  const p = parseJwt(t);
  if (!p) return false;
  const nowSec = Math.floor(Date.now() / 1000);
  return typeof p.exp === "number" ? p.exp > nowSec : true;
}

function getRole() {
  const t = getToken();
  const p = t ? parseJwt(t) : null;
  return p?.role || null;
}

/* ---------------- Route guards ---------------- */
function RequireAuth({ children }) {
  const authed = isAuthed();
  const loc = useLocation();
  if (!authed) {
    return <Navigate to={`/`} replace />;
  }
  return children;
}

function RequireAdmin({ children }) {
  const authed = isAuthed();
  const role = getRole();
  const loc = useLocation();

  if (!authed) {
    return <Navigate to={`/`} replace />;
  }
  if (role !== "admin") {
    // Non-admins go home (since dashboard is removed)
    return <Navigate to="/" replace />;
  }
  return children;
}

/* -------------- Layout pad for fixed navbar -------------- */
function PagePad({ children }) {
  // Navbar ~86px tall
  return <div style={{ paddingTop: 96 }}>{children}</div>;
}

/* -------------------- App -------------------- */
export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <PagePad>
        <Routes>
          {/* Public */}
          <Route path="/" element={<Homepage />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />

          {/* Cybersecurity */}
          
          <Route path="/services/gmp" element={<GMPService />} />
          <Route path="/services/gcp" element={<GCPService />} />
          <Route path="/services/gdp" element={<GDPService />} />
          <Route path="/services/glp" element={<GLPService />} />
          <Route path="/services/gpvp" element={<GPVPService />} />
          

          {/* Admin area */}
          <Route
            path="/admin"
            element={
              <RequireAdmin>
                <Admin />
              </RequireAdmin>
            }
          />
          <Route
            path="/admin/jobs"
            element={
              <RequireAdmin>
                <AdminJobs />
              </RequireAdmin>
            }
          />
          <Route
            path="/admin/jobs/new"
            element={
              <RequireAdmin>
                <AdminJobForm />
              </RequireAdmin>
            }
          />
          <Route
            path="/admin/jobs/:id/edit"
            element={
              <RequireAdmin>
                <AdminJobForm />
              </RequireAdmin>
            }
          />
          <Route
            path="/admin/applications"
            element={
              <RequireAdmin>
                <AdminApplications />
              </RequireAdmin>
            }
          />

          {/* Fallbacks */}
          <Route path="/home" element={<Navigate to="/" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </PagePad>
      
      <Footer />
    </BrowserRouter>
  );
}
