import {StatCard} from '../components/StatCard.jsx';

export const StatsGrid = ({totalEvents, featuredEvents, totalVenues}) => {
    return (
        <div className="stats-grid">
            <StatCard label="Ukupno događaja" value={totalEvents} />
            <StatCard label="Istaknuti događaji" value={featuredEvents} />
            <StatCard label="Lokacije" value={totalVenues} />
        </div>
    );
}