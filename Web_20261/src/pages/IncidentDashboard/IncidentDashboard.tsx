import { useContext, useEffect, useState } from "react";
import { IncidentCard } from "../../components/IncidentCard";
import { IncidentsContext } from "../../context/IncidentsContext";
import { useNavigate } from "react-router-dom";

export const IncidentDashboard = () => {
  const { incidentsList, statusFilter, setStatusFilter } = useContext(IncidentsContext);
  const navigate = useNavigate();
  const [filteredList, setFilteredList] = useState(incidentsList);

  useEffect(() => {
    if (statusFilter === "all") {
      setFilteredList(incidentsList);
    } else if (statusFilter === "pending") {
      setFilteredList(incidentsList.filter((incident) => incident.status === "pending"));
    }
  }, [statusFilter, incidentsList]);

  return (
    <>
      <h1>Dashboard incidencias</h1>
      <button onClick={() => navigate("/summary")}>ir al summary</button>
      <h2>status</h2>
      <button onClick={() => {setStatusFilter('pending')}}>filtrar por pending</button>
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        {filteredList.map((incident) => (
          <IncidentCard key={incident.id} incident={incident} />
        ))}
      </div>
    </>
  );
};
