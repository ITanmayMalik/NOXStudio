import { services } from './serviceCatalog.ts';

export const categories = [...services.map((s) => s.name), 'Other / Custom'];
export const limits = { name: 100, email: 254, message: 3000 };
export type Field = keyof typeof limits;

export function issue(field: Field, value: string) {
  const trimmed = value.trim();
  if (value.length > limits[field]) return 'Use at most ' + limits[field] + ' characters.';
  if (/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(value))
    return 'Remove any hidden formatting and enter plain text.';
  if (field === 'name' && (trimmed.length < 2 || /[<>\r\n]/.test(value))) return 'Enter your full name.';
  if (
    field === 'email' &&
    (!/^[^\s<>@,;:"]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i.test(trimmed) || /[\r\n]/.test(value))
  )
    return 'Check the email address and try again.';
  if (field === 'message' && trimmed.length < 10)
    return 'Describe the project in at least 10 characters.';
  return '';
}
