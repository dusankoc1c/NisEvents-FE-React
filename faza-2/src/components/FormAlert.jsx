export const FormAlert = ({ type, message }) => {
  let alertClass = 'form-alert form-alert-error';

  if (message === '') {
    return null;
  }

  if (type === 'success') {
    alertClass = 'form-alert form-alert-success';
  }

  return (
    <div className={alertClass} role="alert">
      {message}
    </div>
  );
};