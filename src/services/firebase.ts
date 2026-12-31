import { getApp, getApps, initializeApp, type FirebaseApp } from 'firebase/app';
import { getFirestore, type Firestore } from 'firebase/firestore';
import { getFirebasePublicConfig, isFirebaseConfigured } from '@/utils/env';

let cachedApp: FirebaseApp | null = null;
let cachedDb: Firestore | null = null;

/**
 * Returns a lazily initialized Firebase App when public client config is provided.
 * Reuses any already-initialized default Firebase app from the classic portfolio.
 */
export function getFirebaseApp(): FirebaseApp | null {
  if (getApps().length > 0) {
    cachedApp = getApp();
    return cachedApp;
  }

  if (!isFirebaseConfigured()) {
    return null;
  }

  if (cachedApp) {
    return cachedApp;
  }

  cachedApp = initializeApp(getFirebasePublicConfig());
  return cachedApp;
}

/**
 * Returns the Firestore client instance when Firebase is configured, or null otherwise.
 */
export function getFirestoreDb(): Firestore | null {
  if (cachedDb) {
    return cachedDb;
  }

  const app = getFirebaseApp();
  if (!app) {
    return null;
  }

  cachedDb = getFirestore(app);
  return cachedDb;
}
