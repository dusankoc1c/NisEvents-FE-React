import { use, useEffect, useState, useSyncExternalStore } from 'react';
import { useNavigate } from 'react-router';
import { AdminHeader } from '../../components/AdminHeader.jsx';
import { FormAlert } from '../../components/FormAlert.jsx';
import { VenueForm } from '../../components/VenueForm.jsx';
import { VenueTable } from '../../components/VenueTable.jsx';
import { ConfirmModal } from '../../components/ConfirmModal.jsx';
import { getVenues, createVenue, updateVenue, deleteVenue } from '../../api/venuesApi.js';
import { removeToken } from '../../utils/token.js';
import {
  createEmptyVenueForm,
  createFormFromVenue,
  validateVenueForm,
  buildVenuePayload
} from '../../utils/venueForm.js';
import '../../styles/venues.css';

export const VenuesPage = () => {
    const navigate = useNavigate();

    // stanje
    const [venues, setVenues] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [loadError, setLoadError] = useState('');
    const [alertType, setAlertType] = useState('');
    const [alertMessage, setAlertMessage] = useState('');
    const [formData, setFormData] = useState(createEmptyVenueForm());
    const [editingVenueId, setEditingVenueId] = useState(null);
    const [isSaving, setIsSaving] = useState(false);
    const [venueIdToDelete, setVenueIdToDelete] = useState(null);
    const [isDeleting, setIsDeleting] = useState(false);
    const isEditMode = editingVenueId !== null;

    //helperi
    function handleUnauthorized() {
      removeToken();
      navigate('/admin/login');
    }

    function showAlert(type, message) {
      setAlertType(type);
      setAlertMessage(message);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function updateField(fieldName, value) {
      setFormData(prevForm => ({
        ...prevForm,
        [fieldName]: value
      }));
    }

    function resetForm() {
      setFormData(createEmptyVenueForm());
      setEditingVenueId(null);
    }

    //ucitavanje
    async function loadVenues() {
      try{
        const venuesData = await getVenues();
        setVenues(venuesData);
      } catch (error) {
        if (error.message === 'UNAUTHORIZED') {
          handleUnauthorized();
        } else {
          setLoadError('Greska pri ucitavanju sa servera');
        }
      } finally {
        setIsLoading(false);
      }
    }
    useEffect(() => {
      loadVenues();
    }, []);

    // akcije

    function handleEdit(venue) {
      setEditingVenueId(venue.id);
      setFormData(createFormFromVenue(venue));
      setAlertMessage('');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function handleCancelEdit(){
        resetForm();
        setAlertMessage('');
    }

    async function handleSubmit(event){
      event.preventDefault();
      let successMessage = "Mesto je dodato.";
      const validationMessage = validateVenueForm(formData);

      if(validationMessage !== ''){
        showAlert('error', validationMessage);
        return;
      }

      setIsSaving(true);
      setAlertMessage('');

      try{
        const payload = buildVenuePayload(formData);
        if(isEditMode){
          await updateVenue(editingVenueId, payload);
          successMessage = "Mesto je azurirano";
        }else{
          await createVenue(payload);
        }
        resetForm();
        await loadVenues;
        showAlert('succes', successMessage);
      }catch (error) {
      if (error.message === 'UNAUTHORIZED') {
        handleUnauthorized();
      } else {
        showAlert('error', 'Greška pri čuvanju. Pokušaj ponovo.');
      }
    } finally {
      setIsSaving(false);
    }
  }

  function handleAskDelete(venueId) {
    setVenueIdToDelete(venueId);
  }

  function handleCancelDelete() {
    setVenueIdToDelete(null);
  }

  async function handleConfirmDelete() {
    setIsDeleting(true);

    try {
      await deleteVenue(venueIdToDelete);

      if (venueIdToDelete === editingVenueId) {
        resetForm();
      }

      setVenueIdToDelete(null);
      await loadVenues();
      showAlert('success', 'Mesto je obrisano.');
    } catch (error) {
      setVenueIdToDelete(null);

      if (error.message === 'UNAUTHORIZED') {
        handleUnauthorized();
      } else {
        showAlert('error', 'Mesto nije obrisano. Mesta koja imaju događaje ne mogu se obrisati.');
      }
    } finally {
      setIsDeleting(false);
    }
  }

  // priprema prikaza
  let content = null;
  if(isLoading){
    content = <p className='dashboard-message'>Ucitavnje...</p>;
  }else if(loadError !== ''){
    content = <FormAlert type="error" message={loadError}/>
  }else{
     content = (
      <>
        <FormAlert type={alertType} message={alertMessage} />

        <VenueForm
          formData={formData}
          isEditMode={isEditMode}
          isSaving={isSaving}
          onChange={updateField}
          onSubmit={handleSubmit}
          onCancel={handleCancelEdit}
        />

        <VenueTable venues={venues} onEdit={handleEdit} onDelete={handleAskDelete} />
      </>
    );
  }

  let modal = null;
  if(venueIdToDelete !== null){
    modal = (
      <ConfirmModal
      title = "Briasanje meste"
      message="Da li ste sigurni da zelite da obrisete mesto?"
      confirmText="Obrisi"
      isBusy={isDeleting}
      onConfirm={handleConfirmDelete}
      onCancel={handleCancelDelete}
      />
    );
  }

  // priakz
  return (
    <div>
      <AdminHeader/>
      <main className='venues-main'>
        <div className='venues-head'>
          <h1 className='venues-title'>Mesta</h1>
          <p className='venues-subtitle'>Lokali i prostori u kojima se odrzavaju dogadjaji</p>
        </div>

        {content}
      </main>

      {modal}
    </div>
  )

}