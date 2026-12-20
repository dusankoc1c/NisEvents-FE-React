import { VenueRow } from "./VenueRow.jsx";

export const VenueTable = ({venues, onEdit, onDelete}) => {
    const rows = [];
    if(venues.length === 0){
        return (
      <div className="table-card">
        <p className="dashboard-message">Nema mesta. Dodaj prvo!</p>
      </div>
    );
  }

  for (let index = 0; index < venues.length; index++) {
    const venue = venues[index];
    rows.push(
      <VenueRow key={venue.id} venue={venue} onEdit={onEdit} onDelete={onDelete} />
    );
  }


  return (
    <div className="table-card">
      <div className="table-scroll">
        <table className="venue-table">
          <thead>
            <tr>
              <th>Naziv</th>
              <th>Adresa</th>
              <th>Ocena</th>
              <th>Akcije</th>
            </tr>
          </thead>
          <tbody>{rows}</tbody>
        </table>
      </div>
    </div>
  );
}