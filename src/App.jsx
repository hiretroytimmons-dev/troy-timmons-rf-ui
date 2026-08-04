import { useState } from "react";
import BrandRail from "./components/BrandRail";
import Sidebar from "./components/Sidebar";
import EventHeader from "./components/EventHeader";
import SetupGuide from "./components/SetupGuide";
import ComingSoon from "./components/ComingSoon";
import "./styles/app.scss";

function App() {
  const [activePage, setActivePage] = useState("Attendees");

  return (
    <div className="app-shell">
      <BrandRail />

      <Sidebar
        activePage={activePage}
        onPageChange={setActivePage}
      />

      <main className="main-content">
{activePage === "Attendees" ? (
  <>
    <EventHeader />
    <SetupGuide />
  </>
) : (
  <ComingSoon pageName={activePage.replace(" (Coming Soon)", "")} />
)}
      </main>
    </div>
  );
}

export default App;