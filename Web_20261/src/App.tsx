import "./App.css";
import { Routes, Route } from "react-router-dom";
import { IncidentsProvider } from "./context/IncidentsContext";
import { IncidentDashboard } from "./pages/IncidentDashboard/IncidentDashboard";
import { Summary } from "./pages/Summary/Summary";

function App() {
  return (
    <IncidentsProvider>
      <Routes>
        <Route path="/" element={<IncidentDashboard />} />
        <Route path="/summary" element={<Summary/>} />
      </Routes>
    </IncidentsProvider>
  );
}

export default App;
