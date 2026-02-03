import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import Landing from "./pages/Landing.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Squads from "./pages/Squads.jsx";
import SquadDetail from "./pages/SquadDetail.jsx";
import Formations from "./pages/Formations.jsx";
import Evaluate from "./pages/Evaluate.jsx";
import EvaluationDetail from "./pages/EvaluationDetail.jsx";
import CaseStudies from "./pages/CaseStudies.jsx";
import Architecture from "./pages/Architecture.jsx";
import Documentation from "./pages/Documentation.jsx";
import Settings from "./pages/Settings.jsx";
import NotFound from "./pages/NotFound.jsx";

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/squads" element={<Squads />} />
        <Route path="/squads/:id" element={<SquadDetail />} />
        <Route path="/formations" element={<Formations />} />
        <Route path="/evaluate" element={<Evaluate />} />
        <Route path="/evaluations/:id" element={<EvaluationDetail />} />
        <Route path="/case-studies" element={<CaseStudies />} />
        <Route path="/architecture" element={<Architecture />} />
        <Route path="/documentation" element={<Documentation />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  );
}
