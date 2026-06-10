export function validateGroupForm(formData) {
  const name = formData.get('name')?.trim() ?? '';
  if (name.length === 0) {
    return { isValid: false, message: 'Название группы не может быть пустым' };
  }
  if (name.length > 100) {
    return { isValid: false, message: 'Название группы не должно превышать 100 символов' };
  }

  const abbreviation = formData.get('abbreviation')?.trim() ?? '';
  if (abbreviation.length === 0) {
    return { isValid: false, message: 'Сокращение не может быть пустым' };
  }
  if (abbreviation.length > 50) {
    return { isValid: false, message: 'Сокращение не должно превышать 50 символов' };
  }

  const yearOfAdmission = formData.get('yearOfAdmission')?.trim() ?? '';
  if (yearOfAdmission.length === 0) {
    return { isValid: false, message: 'Год поступления не может быть пустым' };
  }
  if (yearOfAdmission.length > 10) {
    return { isValid: false, message: 'Год поступления не должен превышать 10 символов' };
  }

  return { isValid: true, message: '' };
}
