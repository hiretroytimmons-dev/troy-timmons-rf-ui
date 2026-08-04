import { useState } from "react";
import EditEventModal from "./EditEventModal";
import summitImage from "../assets/images/summit-logo.png";

function EventHeader() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <header className="event-header">
        <div className="event-header__details">
          <img
            className="event-header__image"
            src={summitImage}
            alt="RainFocus Summit"
          />

          <div>
            <h2 className="event-header__title">RainFocus Summit</h2>
            <p className="event-header__meta">December 15th</p>
            <p className="event-header__meta">Lehi, Utah</p>
          </div>
        </div>

        <button
          className="event-header__button"
          type="button"
          onClick={() => setIsModalOpen(true)}
        >
          Edit event
        </button>
      </header>

      <EditEventModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}

export default EventHeader;