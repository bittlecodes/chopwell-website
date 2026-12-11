// Add confirmed public links here. Unset links are not rendered as fake buttons.
export const site = {
  creator: '',
  youtubeUrl: 'https://www.youtube.com/@chopwell',
  testflightUrl: '',
  contactEmail: '',
};
export const withBase = (path: string) => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
