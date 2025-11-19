import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Survey from "@/pages/Survey";
import EcimSurveyPage from "@/pages/EcimSurveyPage";
import AdminSurveyList from "@/pages/AdminSurveyList";
import AdminLogin from "@/pages/AdminLogin";
import AdminRegister from "@/pages/AdminRegister";
import { ProtectedRoute } from "@/components/ProtectedRoute";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<EcimSurveyPage />} />
        <Route path="/survey" element={<EcimSurveyPage />} />
        <Route path="/old-survey" element={<Survey />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/register" element={<AdminRegister />} />
        <Route
          path="/admin/surveys"
          element={
            <ProtectedRoute>
              <AdminSurveyList />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}
