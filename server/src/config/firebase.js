import admin from 'firebase-admin';
import env from './env.js';
import logger from './logger.js';

let firebaseApp;

try {
  firebaseApp = admin.initializeApp({
    projectId: env.FIREBASE_PROJECT_ID,
  });
  logger.info('Firebase Admin SDK initialized successfully');
} catch (error) {
  logger.error('Firebase Admin SDK initialization failed:', error.message);
}

/**
 * Verify a Firebase ID token
 * @param {string} idToken - The Firebase ID token from the client
 * @returns {Promise<object>} Decoded token with uid, email, name, picture
 */
export const verifyFirebaseToken = async (idToken) => {
  try {
    const decodedToken = await admin.auth().verifyIdToken(idToken);
    return {
      uid: decodedToken.uid,
      email: decodedToken.email,
      name: decodedToken.name || decodedToken.email?.split('@')[0],
      picture: decodedToken.picture || null,
      emailVerified: decodedToken.email_verified || false,
    };
  } catch (error) {
    logger.error('Firebase token verification failed:', error.message);
    throw error;
  }
};

export default firebaseApp;
