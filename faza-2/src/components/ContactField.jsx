export const ContactField = ({ label, htmlFor, children }) => {
  return (
    <div className="contact-field">
      <label className="contact-label" htmlFor={htmlFor}>
        {label}
      </label>
      {children}
    </div>
  );
};