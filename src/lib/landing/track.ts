type DataLayerWindow = Window & { dataLayer?: Array<Record<string, unknown>> };

/**
 * Pushes an event for a tag manager to pick up. Nothing is sent anywhere
 * until GTM (or similar) is added to index.html.
 */
export function track(event: 'cta_click' | 'guide_page' | 'switch_view', details: Record<string, unknown>): void {
  const w = window as DataLayerWindow;
  (w.dataLayer = w.dataLayer ?? []).push({ event, version: 'v2-react', ...details });
}
