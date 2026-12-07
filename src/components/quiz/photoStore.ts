import { useSyncExternalStore } from 'react';

/**
 * Guided photos live only in memory for this tab: they are never written to
 * sessionStorage or sent anywhere until a secure upload backend exists.
 * Closing the quiz keeps them; reloading the page clears them.
 */
export interface StoredPhoto {
  file: File;
  url: string;
  confirmed: boolean;
}

let photos: Record<string, StoredPhoto> = {};
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

export const photoStore = {
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  get: () => photos,
  set(id: string, file: File) {
    if (photos[id]) URL.revokeObjectURL(photos[id].url);
    photos = { ...photos, [id]: { file, url: URL.createObjectURL(file), confirmed: false } };
    emit();
  },
  confirm(id: string) {
    if (!photos[id]) return;
    photos = { ...photos, [id]: { ...photos[id], confirmed: true } };
    emit();
  },
  remove(id: string) {
    if (!photos[id]) return;
    URL.revokeObjectURL(photos[id].url);
    const next = { ...photos };
    delete next[id];
    photos = next;
    emit();
  },
};

export function usePhotos() {
  return useSyncExternalStore(photoStore.subscribe, photoStore.get, photoStore.get);
}
