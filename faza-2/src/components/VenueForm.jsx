import {FormField} from './FormField.jsx'

export const VenueForm = ({ formData, isEditMode, isSaving, onChange, onSubmit, onCancel}) => {
    let title = "Dodaj mesto";
    let saveText = "Dodaj mesto";
    let cancelButton = null;

    if(isEditMode){
        title = " Uredi Mesto";
        saveText = " Sacuvaj Izmene ";
        cancelButton = (
            <button type="button" className='button-secondary' onClick={onCancel}>
                Odustani?
            </button>
        );
    }

    if(isSaving){
        saveText = "Cuvanje ...";
    }

    return (
        <form className="form-card venue-form" onSubmit={onSubmit} noValidate>
      <h2 className="venue-form-title">{title}</h2>

      <div className="form-row">
        <FormField label="Naziv mesta *" htmlFor="venue-name">
          <input
            className="form-control"
            id="venue-name"
            type="text"
            placeholder="npr. Tvrđava Niš"
            value={formData.name}
            onChange={(event) => onChange('name', event.target.value)}
          />
        </FormField>
        <FormField label="Adresa" htmlFor="venue-address">
          <input
            className="form-control"
            id="venue-address"
            type="text"
            placeholder="npr. Tvrđava bb, Niš"
            value={formData.address}
            onChange={(event) => onChange('address', event.target.value)}
          />
        </FormField>
      </div>

      <div className="form-row">
        <FormField label="Google Maps link" htmlFor="venue-maps">
          <input
            className="form-control"
            id="venue-maps"
            type="text"
            placeholder="https://maps.google.com/..."
            value={formData.mapsUrl}
            onChange={(event) => onChange('mapsUrl', event.target.value)}
          />
        </FormField>
        <FormField label="Google ocena (0 - 5)" htmlFor="venue-rating">
          <input
            className="form-control"
            id="venue-rating"
            type="number"
            min="0"
            max="5"
            step="0.1"
            placeholder="npr. 4.3"
            value={formData.googleRating}
            onChange={(event) => onChange('googleRating', event.target.value)}
          />
        </FormField>
      </div>

      <div className="form-actions">
        {cancelButton}
        <button type="submit" className="button-primary" disabled={isSaving}>
          {saveText}
        </button>
      </div>
    </form>
    );
};