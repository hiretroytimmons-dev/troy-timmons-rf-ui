import searchIcon from "../assets/icons/search.svg";

const attendeeItems = [
  "Attendees (Coming Soon)",
  "Attendee types",
  "Packages",
  "Reg codes",
  "Discounts",
];

function Sidebar({ activePage, onPageChange }) {
  return (
    <aside className="sidebar">
      <div className="sidebar__event">
        <h1 className="sidebar__title">RainFocus Summit</h1>

        <div className="sidebar__meta">
          <span>Lehi, UT</span>
          <span>December 15th</span>
        </div>
      </div>

      <label className="sidebar__search">
        <img
          className="sidebar__search-icon"
          src={searchIcon}
          alt=""
          aria-hidden="true"
        />

        <input type="search" placeholder="Search" />
      </label>

      <nav className="sidebar__nav" aria-label="Event setup">
        <button
          className={`sidebar__nav-item ${
            activePage === "Attendees" ? "sidebar__nav-item--active" : ""
          }`}
          type="button"
          onClick={() => onPageChange("Attendees")}
        >
          Attendees
        </button>

        {attendeeItems.map((item) => (
          <button
            className={`sidebar__nav-item ${
              activePage === item ? "sidebar__nav-item--active" : ""
            }`}
            type="button"
            key={item}
            onClick={() => onPageChange(item)}
          >
            {item === "Attendees (Coming Soon)" ? "Attendees" : item}
          </button>
        ))}

        <button
            className={`sidebar__section-label sidebar__section-label--spaced sidebar__section-button ${
                activePage === "Content" ? "sidebar__section-button--active" : ""
            }`}
            type="button"
            onClick={() => onPageChange("Content")}
            >
            Content
        </button>

        <button
          className={`sidebar__nav-item ${
            activePage === "Exhibitors" ? "sidebar__nav-item--active" : ""
          }`}
          type="button"
          onClick={() => onPageChange("Exhibitors")}
        >
          Exhibitors
        </button>
      </nav>
    </aside>
  );
}

export default Sidebar;