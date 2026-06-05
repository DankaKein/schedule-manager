export function validateGroupName(name) {
  const trimmed = name?.trim() ?? '';
  if (trimmed.length === 0) {
    return { isValid: false, message: 'Название группы не может быть пустым' };
  }
  if (trimmed.length > 100) {
    return { isValid: false, message: 'Название группы не должно превышать 100 символов' };
  }
  return { isValid: true, message: '' };
}
