export const ImageUpload = ({ previewUrl, onFileSelected }) => {
  let areaContent = null;

  if (previewUrl !== '') {
    areaContent = (
      <>
        <img className="upload-preview" src={previewUrl} alt="Pregled slike" />
        <p className="upload-hint">Klikni da zameniš sliku</p>
      </>
    );
  } else {
    areaContent = (
      <>
        <p className="upload-title">Klikni da dodaš sliku</p>
        <p className="upload-hint">JPG, PNG, WEBP, najviše 5 MB</p>
      </>
    );
  }

  function handleChange(event) {
    const file = event.target.files[0];

    if (file) {
      onFileSelected(file);
    }
  }

  return (
    <div>
      <label className="upload-area" htmlFor="image-input">
        {areaContent}
      </label>
      <input
        className="upload-input"
        id="image-input"
        type="file"
        accept="image/*"
        onChange={handleChange}
      />
    </div>
  );
};