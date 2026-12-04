export const config = {
  apiBaseUrl: (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/$/, '') ?? '',
  siteUrl: (import.meta.env.VITE_SITE_URL as string | undefined) ?? window.location.origin,
  isApiConfigured: Boolean(import.meta.env.VITE_API_BASE_URL),
};
