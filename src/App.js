import React, { useState } from "react";
import UploadCard from "./components/UploadCard";
import HistoryGrid from "./components/HistoryGrid";
import DetailsPanel from "./components/DetailsPanel";

export default function App() {
  const [selectedResumeId, setSelectedResumeId] = useState(null);
  const [refreshSignal, setRefreshSignal] = useState(0);

  // called after upload to refresh list and show details
  function handleUploaded(newId) {
    setRefreshSignal((s) => s + 1);
    setSelectedResumeId(newId);
  }

  return (
    <div className="page">
      <header className="topbar">
        <div className="logo">📄 Resume Analyse</div>
      </header>

      <main className="container">
        <section className="left">
          <UploadCard onUploaded={handleUploaded} />
          <HistoryGrid
            key={refreshSignal} // force refetch when refreshed
            onSelect={(id) => setSelectedResumeId(id)}
          />
        </section>

        <aside className="right">
          <DetailsPanel resumeId={selectedResumeId} />
        </aside>
      </main>

      <footer className="footer">Resume Analyse • Backend: http://localhost:5000</footer>
    </div>
  );
}
