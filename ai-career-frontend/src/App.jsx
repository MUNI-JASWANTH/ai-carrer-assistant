import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import Layout from "./components/Layout";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import CareerChat from "./pages/CareerChat";
import ResumeAnalyzer from "./pages/ResumeAnalyzer";
import JobRecommendations from "./pages/JobRecommendations";
import Profile from "./pages/Profile";
import LoadingScreen from "./components/LoadingScreen";
import AuthError from "./components/AuthError";
import LearningRoadmap from "./pages/LearningRoadmap";
import CoverLetter from "./pages/CoverLetter";
import InterviewPreparation from "./pages/InterviewPreparation";

function ProtectedRoute({ children }) {
  const { initialized, authenticated } = useAuth();

  if (!initialized) return <LoadingScreen />;
  if (!authenticated) return <Navigate to="/login" replace />;
  return children;
}

export default function App() {
  const { initialized, error } = useAuth();

  if (!initialized) return <LoadingScreen message="Starting app..." />;
  if (error) return <AuthError error={error} />;

  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="chat" element={<CareerChat />} />
          <Route path="chat/:conversationId" element={<CareerChat />} />
          <Route path="resume" element={<ResumeAnalyzer />} />
          <Route path="interview" element={<InterviewPreparation />}/>
          <Route path="jobs" element={<JobRecommendations />} />
          <Route path="roadmap" element={<LearningRoadmap />} />
          <Route path="cover-letter" element={<CoverLetter />} />
          <Route path="profile" element={<Profile />} />
      </Route>

      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}
