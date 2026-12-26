export const VenueRow = ({venue, onEdit, onDelete}) => {
    let ratingText = '—';

    if (venue.googleRating !== null && venue.googleRating !== undefined) {
      ratingText = '★ ' + venue.googleRating;
    }
    let addressText = "-";
    let mapLink = null;

    if(venue.address){
        addressText = venue.address;
    }

    if(venue.mapsUrl) {
      mapLink = (
      <a className="venue-map-link" href={venue.mapsUrl} target="_blank" rel="noreferrer">
        Otvori mapu
      </a>
    );
  }

  return (
    <tr className="venue-row">
      <td className="venue-name">{venue.name}</td>
      <td>
        <div>{addressText}</div>
        {mapLink}
      </td>
      <td className="venue-rating">{ratingText}</td>
      <td>
        <div className="row-actions">
          <button type="button" className="button-small button-edit" onClick={() => onEdit(venue)}>
            Uredi
          </button>
          <button type="button" className="button-small button-delete" onClick={() => onDelete(venue.id)}>
            Obriši
          </button>
        </div>
      </td>
    </tr>
  );
};