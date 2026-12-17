import {EventRow} from "./EventRow.jsx";

export const EventTable = ({events, onEdit, onDelete}) => {
    const rows = [];

    if( events.length === 0) {
        return (
            <div className="table-card">
                <p className="dashboard-message">Nema događaja za prikaz.</p>
            </div>
        )
    }

    for(let index = 0; index < events.length; index++) {
        const eventItem = events[index];
rows.push(
    <EventRow key={eventItem.id} eventItem={eventItem} onEdit={onEdit} onDelete={onDelete} />
)
    }

    return (
    <div className="table-card">
      <div className="table-scroll">
        <table className="event-table">
          <thead>
            <tr>
              <th>Događaj</th>
              <th>Datum</th>
              <th className="col-venue">Mesto</th>
              <th className="col-status">Status</th>
              <th>Akcije</th>
            </tr>
          </thead>
          <tbody>{rows}</tbody>
        </table>
      </div>
    </div>
  );
}