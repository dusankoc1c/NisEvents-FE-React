import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { AdminHeader } from '../../components/AdminHeader.jsx';
import { StatsGrid } from '../../components/StatsGrid.jsx';
import { EventFilters } from '../../components/EventFilters.jsx';
import { EventTable } from '../../components/EventTable.jsx';
import { ConfirmModal } from '../../components/ConfirmModal.jsx';
import { getEvents, deleteEvent } from '../../api/eventApi.js';
import { getVenues } from '../../api/venuesApi.js';
import { removeToken } from '../../utils/token.js';
import { filterEvents, countFeatured } from '../../utils/eventFilters.js';
import '../../styles/dashboard.css';


export const DashboardPage = () => {

    const [events, setEvents] = useState([]);
    const [venueCount, setVenueCount] = useState(0);
    const [isLoading, setIsLoading] = useState(true);
    const [errorMessage, setErrorMessage] = useState('');
    const [searchText, setSearchText] = useState('');
    const [activeFilter, setActiveFilter] = useState('all');
    const [eventIdToDelete, setEventIdToDelete] = useState(null);
    const [isDeleting, setIsDeleting] = useState(false);
    const navigate = useNavigate();

    function handleError(error, message) {
    if (error.message === 'UNAUTHORIZED') {
      removeToken();
      navigate('/admin/login');
    } else {
      setErrorMessage(message);
    }}

    async function loadData() {
        try {
            const eventsData = await getEvents();
            const venuesData = await getVenues();
            setEvents(eventsData);
            setVenueCount(venuesData.length);
        } catch (error) {
            handleError(error, 'Greška prilikom učitavanja podataka.');
        } finally {
            setIsLoading(false);
        }
    } 

    // UZE EFFECT NASTAVK ------------------------
    useEffect(() => {
        loadData();
    }, []);

    // akcije
    function handleAdd(){
        navigate('/admin/events/new');
    }
    function handleEdit(eventId){
        navigate(`/admin/events/${eventId}/edit`);
    }
    function handleDelete(eventId){
        setEventIdToDelete(eventId);
    }
    async function handleConfirmDelete() {
        setIsDeleting(true);
        try {
            await deleteEvent(eventIdToDelete);
            setEventIdToDelete(null);
            await loadData(); 
        } catch (error) {
            setEventIdToDelete(null);
            handleError(error, 'Greška prilikom brisanja događaja.');
        } finally {
            setIsDeleting(false);
        }
    }
    function handleCancelDelete() {
        setEventIdToDelete(null);
    }

    // izvedeni podaci, lista za prikaz se ne cuva u stanjju
    const visibleEvents = filterEvents(events, activeFilter, searchText);
    const featuredCount = countFeatured(events);

    // prikaz
    let errorBox= null;
    if(errorMessage !== ''){
        errorBox = <div className="dashboard-error" role="alert">{errorMessage}</div>;
    }

    let content = null;
    if(isLoading){
        content = <p className="dashboard-message">Učitavanje...</p>;
    }else if (errorMessage !== '' && events.length === 0){
        content = null;
    }else {
        content = (
            <>
            <StatsGrid totalEvents={events.length} featuredEvents={featuredCount} totalVenues={venueCount} />
            <EventFilters
                activeFilter={activeFilter}
                onFilterChange={setActiveFilter}
                searchText={searchText}
                onSearchChange={setSearchText}
            />
            <EventTable 
            events={visibleEvents} 
            onAdd={handleAdd}
            onEdit={handleEdit}
            onDelete={handleDelete}/>
            </>
        );
    }

    let modal = null;
    if(eventIdToDelete !== null){
        modal = (
            <ConfirmModal 
            title ="Potvrda brisanja"
            message="Da li ste sigurni da želite da obrišete ovaj događaj?" 
            confirmText="Obriši"
            isBusy={isDeleting}
            onConfirm={handleConfirmDelete} 
            onCancel={handleCancelDelete}></ConfirmModal>
        );
    }

    return (
        <div>
            <AdminHeader />
            <main className="dashboard-main">
        <div className="dashboard-head">
          <div>
            <h1 className="dashboard-title">Događaji</h1>
            <p className="dashboard-subtitle">Pregled i upravljanje događajima na sajtu</p>
          </div>
          <button type="button" className="button-primary" onClick={handleAdd}>
            + Dodaj događaj
          </button>
        </div>

        {errorBox}
        {content}
      </main>

      {modal}
        </div>
    );
};

export default DashboardPage;