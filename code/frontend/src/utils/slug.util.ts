/**
 * Generates an SEO-friendly URL slug matching the backend destinations.service logic.
 * Example: "Sigiriya Rock Fortress!" -> "sigiriya-rock-fortress"
 */
export const generateSlug = (text: string): string => {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
};
