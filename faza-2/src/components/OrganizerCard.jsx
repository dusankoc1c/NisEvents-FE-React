export const OrganizerCard = ({ onSuggest }) => {
  return (
    <div className="organizer-card">
      <div className="organizer-card-top">
        <span className="organizer-card-icon">
          <img src="/img/kalendar.png" alt="" />
        </span>
        <div>
          <h3 className="organizer-card-title">Organizuješ događaj?</h3>
          <p className="organizer-card-text">
            Pošalji nam naziv, datum i mesto, pa ćemo ga pregledati za objavu.
          </p>
        </div>
      </div>

      <div className="organizer-card-bottom">
        <button type="button" className="organizer-card-button" onClick={onSuggest}>
          Predloži događaj
        </button>
      </div>
    </div>
  );
};