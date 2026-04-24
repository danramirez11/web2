import { useContext } from "react";
import { IncidentsContext } from "../../context/IncidentsContext";
import { IncidentCard } from "../../components/IncidentCard";
import { useNavigate } from "react-router-dom";

export const Summary = () => {
  const { incidentsList, incidentsFeature } = useContext(IncidentsContext);
  const navigate = useNavigate();


  return (
    <>
      <h1>Summary</h1>

      <button onClick={() => navigate('/')}>ir a tickets</button>

      <h3>destacados</h3>
      {
        incidentsFeature.length > 0 && incidentsFeature.map((incident) => (
          <IncidentCard key={incident.id} incident={incident} />
        ))
      }

      <h3>indicadores</h3>

      <p>total de incidencias: {incidentsList.length}</p>
      <p>cantidad pendientes: {incidentsList.filter((i) => i.status === "pending").length}</p>
      <p>cantidad en proceso: {incidentsList.filter((i) => i.status === "in-progress").length}</p>
      <p>cantidad resueltas: {incidentsList.filter((i) => i.status === "resolved").length}</p>

      <p>cantidad de incidencias destacadas: {incidentsFeature.length}</p>
      <p>cantidad de incidencias de prioridad alta: {incidentsList.filter((i) => i.priority === "high").length}</p>

    </>
  );
};
