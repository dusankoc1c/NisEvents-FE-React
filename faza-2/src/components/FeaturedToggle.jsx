export const FeaturedToggle = ({ isOn, onToggle }) => {
  let rowClass = 'toggle-row';

  if (isOn) {
    rowClass = 'toggle-row toggle-row-on';
  }

  return (
    <button type="button" className={rowClass} role="switch" aria-checked={isOn} onClick={onToggle}>
      <span className="toggle-track"></span>
      <span>
        <span className="toggle-label">Istaknuti događaj</span>
        <span className="toggle-sub">Prikazuje se u sekciji „Istaknuto" na početnoj strani</span>
      </span>
    </button>
  );
};