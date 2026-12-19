import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import { AdminHeader } from '../../components/AdminHeader.jsx';
import { FormSection } from '../../components/FormSection.jsx';
import { FormField } from '../../components/FormField.jsx';
import { FormAlert } from '../../components/FormAlert.jsx';
import { PriceField } from '../../components/PriceField.jsx';
import { ImageUpload } from '../../components/ImageUpload.jsx';
import { FeaturedToggle } from '../../components/FeaturedToggle.jsx';
import { getCategories } from '../../api/categoriesApi.js';
import { getVenues } from '../../api/venuesApi.js';
import { getEventById, createEvent, updateEvent, uploadEventImage } from '../../api/eventApi.js';
import { buildImageUrl } from '../../api/api.js';
import { removeToken } from '../../utils/token.js';
import { createEmptyForm, createFormFromEvent, validateForm, buildEventPayload } from '../../utils/eventForm.js';
import '../../styles/event-form.css';

const MAX_IMAGE_SIZE = 5 * 1024 * 1024; 

export const EventFormPage = () => {

    const { eventId } = useParams();
    const isEditMode = eventId !== undefined;
    const navigate = useNavigate();

    const [formData, setFormData] = useState(createEmptyForm());
    const [categories, setCategories] = useState([]);
    const [venues, setVenues] = useState([]);
    const [imageFile, setImageFile] = useState(null);
    const [imagePreview, setImagePreview] = useState('');
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [loadError, setLoadError] = useState('');
    const [alertType, setAlertType] = useState('');
    const [alertMessage, setAlertMessage] = useState('');

    function handleUnauthorized() {
        removeToken();
        navigate('/admin/login');
    }

    useEffect(() => {
        async function loadInitialData() {
          try {
            const categoriesData = await getCategories();
            const venuesData = await getVenues();
            setCategories(categoriesData);
            setVenues(venuesData);

            if (isEditMode) {
              const eventData = await getEventById(eventId);
              setFormData(createFormFromEvent(eventData));
              setImagePreview(buildImageUrl(eventData.imageUrl));
            }
          } catch (error) {
  console.log('Greška pri učitavanju:', error);
  if (error.message === 'UNAUTHORIZED') {
            } else {
              setLoadError('Greška pri učitavanju podataka.');
            }
          } finally {
            setIsLoading(false);
          }
        }

        loadInitialData();
      }, [eventId]);

    // promena polja NASTAVAK 0-------------

    function updateField(fieldName, value) {
        setFormData(prevForm => ({
            ...prevForm,
            [fieldName]: value
        }));
    }

    function showAlert(type, message) {
        setAlertType(type);
        setAlertMessage(message);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function handleImageSelected(file) {
        if (file.size > MAX_IMAGE_SIZE) {
            showAlert('error', 'Slika je prevelika. Maksimalna veličina je 5MB.');
            return;
        }

        setImageFile(file);
        setImagePreview(URL.createObjectURL(file));
    }

    // cuvanje

    async function handleSubmit(event) {
      event.preventDefault();

      let idForImage = eventId;
      let successMessage = 'Uspesno kreiran događaj.';
      const validationMessage = validateForm(formData);

      if (validationMessage !== '') {
          showAlert('error', validationMessage);
          return;
      }

      setIsSaving(true);
      setAlertMessage('');

      try {
        const payload = buildEventPayload(formData);

        if (isEditMode) {
          await updateEvent(eventId, payload);
          successMessage = 'Događaj je uspešno ažuriran!';
        } else {
          const savedEvent = await createEvent(payload);
          idForImage = savedEvent.id;
        }

        if (imageFile !== null) {
          await uploadEventImage(idForImage, imageFile);
        }

        showAlert('success', successMessage);
        setTimeout(() => {
          navigate('/admin/dashboard');
        }, 1500);
      } catch (error) {
        if (error.message === 'UNAUTHORIZED') {
          handleUnauthorized();
        } else if (error.message === 'IMAGE_ERROR') {
          // Događaj je već sačuvan, pa korisnika vraćamo na listu da ga ne bi dodao dvaput
          showAlert('error', 'Događaj je sačuvan, ali slika nije otpremljena. Otvori događaj i pokušaj ponovo.');
          setTimeout(() => {
            navigate('/admin/dashboard');
          }, 3000);
        } else {
          setIsSaving(false);
          showAlert('error', 'Greška pri čuvanju. Pokušaj ponovo.');
        }
      }
    }

    // prikaz :

    let pageTitle = 'Novi događaj';
    let saveText = 'Sačuvaj događaj';
    if (isEditMode) {
      pageTitle = 'Uredi događaj';
      saveText = 'Sačuvaj izmene';
    }
    if (isSaving) {
      saveText = 'Čuvanje...';
    }


    // opcije
    const categoryOptions = [];
    for (let index = 0; index < categories.length; index++) {
      const category = categories[index];
      categoryOptions.push(
        <option key={category.id} value={category.id}>{category.name}</option>
      );
    }

    const venueOptions = [];
    for (let index = 0; index < venues.length; index++) {
      const venue = venues[index];
      venueOptions.push(
        <option key={venue.id} value={venue.id}>{venue.name}</option>
      );
    }

    let content = null;
    if (isLoading) {
      content = <p className="form-message">Učitavanje...</p>;
    } else if (loadError !== '') {
      content = <FormAlert type="error" message={loadError} />;
    } else {
      content = (
        <>
          <FormAlert type={alertType} message={alertMessage} />

          <form className="form-card" onSubmit={handleSubmit} noValidate>
            <FormSection title="Osnovne informacije">
              <div className="form-row form-row-single">
                <FormField label="Naziv događaja *" htmlFor="title">
                  <input
                    className="form-control"
                    id="title"
                    type="text"
                    placeholder="npr. Bajaga i Instruktori"
                    value={formData.title}
                    onChange={(event) => updateField('title', event.target.value)}
                  />
                </FormField>
              </div>
              <div className="form-row form-row-single">
                <FormField label="Opis" htmlFor="description">
                  <textarea
                    className="form-control"
                    id="description"
                    placeholder="Kratak opis događaja..."
                    value={formData.description}
                    onChange={(event) => updateField('description', event.target.value)}
                  />
                </FormField>
              </div>
            </FormSection>

            <FormSection title="Datum i vreme">
              <div className="form-row">
                <FormField label="Datum *" htmlFor="event-date">
                  <input
                    className="form-control"
                    id="event-date"
                    type="date"
                    value={formData.eventDate}
                    onChange={(event) => updateField('eventDate', event.target.value)}
                  />
                </FormField>
                <FormField label="Vreme početka *" htmlFor="event-time">
                  <input
                    className="form-control"
                    id="event-time"
                    type="time"
                    value={formData.eventTime}
                    onChange={(event) => updateField('eventTime', event.target.value)}
                  />
                </FormField>
              </div>
            </FormSection>

            <FormSection title="Kategorija i mesto">
              <div className="form-row">
                <FormField label="Kategorija *" htmlFor="category">
                  <select
                    className="form-control"
                    id="category"
                    value={formData.categoryId}
                    onChange={(event) => updateField('categoryId', event.target.value)}
                  >
                    <option value="">Izaberi kategoriju</option>
                    {categoryOptions}
                  </select>
                </FormField>
                <FormField label="Mesto *" htmlFor="venue">
                  <select
                    className="form-control"
                    id="venue"
                    value={formData.venueId}
                    onChange={(event) => updateField('venueId', event.target.value)}
                  >
                    <option value="">Izaberi mesto</option>
                    {venueOptions}
                  </select>
                </FormField>
              </div>
            </FormSection>

            <FormSection title="Slika događaja">
              <ImageUpload previewUrl={imagePreview} onFileSelected={handleImageSelected} />
            </FormSection>

            <FormSection title="Cena">
              <PriceField
                priceType={formData.priceType}
                price={formData.price}
                onChange={updateField}
              />
            </FormSection>

            <FormSection title="Prikaz">
              <FeaturedToggle
                isOn={formData.isFeatured}
                onToggle={() => updateField('isFeatured', !formData.isFeatured)}
              />
            </FormSection>

            <div className="form-actions">
              <button
                type="button"
                className="button-secondary"
                onClick={() => navigate('/admin/dashboard')}
              >
                Odustani
              </button>
              <button type="submit" className="button-primary" disabled={isSaving}>
                {saveText}
              </button>
            </div>
          </form>
        </>
      );
    }

    return (
      <div>
        <AdminHeader/>
        <main className="form-main">
          <div className="form-head">
            <h1 className="form-title">{pageTitle}</h1>
            <Link className="form-back" to="/admin/dashboard">← Nazad</Link>
          </div>

          {content}
        </main>
      </div>
    );
}