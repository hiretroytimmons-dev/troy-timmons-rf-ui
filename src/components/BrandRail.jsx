import rainfocusLogo from "../assets/icons/rainfocus-logo.svg";

function BrandRail() {
  return (
    <aside className="brand-rail" aria-label="RainFocus brand">
      <img
        className="brand-rail__logo"
        src={rainfocusLogo}
        alt="RainFocus"
      />
    </aside>
  );
}

export default BrandRail;