export const FormField = ({ label, htmlFor, children }) => {
  return (
    <div className="form-field">
      <label className="form-label" htmlFor={htmlFor}>{label}</label>
      {children}
    </div>
  );
};