export function convertToAmPm(time24:string) {
  const [hour, minute] = time24.split(':').map(Number);

  const ampm = hour >= 12 ? 'PM' : 'AM';
  const hour12 = hour % 12 || 12;

  return `${hour12}:${minute?.toString().padStart(2, '0')} ${ampm}`;
}