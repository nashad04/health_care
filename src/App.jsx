import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Layout from "./components/Layout";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Patients from "./pages/Patients";
import AddPatient from "./pages/AddPatient";
import Appointments from "./pages/Appointments";
import MedicalRecords from "./pages/MedicalRecords";
import LabReports from "./pages/LabReports";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";

function ProtectedLayout({ children }) {
  return (
    <ProtectedRoute>
      <Layout>{children}</Layout>
    </ProtectedRoute>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard"       element={<ProtectedLayout><Dashboard /></ProtectedLayout>} />
          <Route path="/patients"        element={<ProtectedLayout><Patients /></ProtectedLayout>} />
          <Route path="/add-patient"     element={<ProtectedLayout><AddPatient /></ProtectedLayout>} />
          <Route path="/appointments"    element={<ProtectedLayout><Appointments /></ProtectedLayout>} />
          <Route path="/medical-records" element={<ProtectedLayout><MedicalRecords /></ProtectedLayout>} />
          <Route path="/lab-reports"     element={<ProtectedLayout><LabReports /></ProtectedLayout>} />
          <Route path="/profile"         element={<ProtectedLayout><Profile /></ProtectedLayout>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
