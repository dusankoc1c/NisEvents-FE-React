export function createEmptyContactForm() {
  return {
    name: '',
    email: '',
    message: ''
  };
}

export function validateContactForm(formData) {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (formData.name.trim() === '') {
    return 'Upiši ime i prezime.';
  }

  if (!emailPattern.test(formData.email.trim())) {
    return 'Upiši ispravnu email adresu.';
  }

  if (formData.message.trim() === '') {
    return 'Upiši poruku.';
  }

  return '';
}


export function buildTemplateParams(formData, topic) {
  return {
    from_name: formData.name.trim(),
    from_email: formData.email.trim(),
    subject: topic,
    message: formData.message.trim()
  };
}