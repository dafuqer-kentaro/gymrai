import { db } from './firebase';
import { 
  collection, 
  doc, 
  getDoc, 
  getDocs, 
  setDoc, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  query, 
  where,
  DocumentData
} from 'firebase/firestore';

// Helper to get a typed collection reference
const getCollectionPath = (uid: string, path: string) => `users/${uid}/${path}`;

export const getDocument = async <T = DocumentData>(uid: string, path: string, docId: string): Promise<T | null> => {
  try {
    const docRef = doc(db, getCollectionPath(uid, path), docId);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() } as T;
    }
    return null;
  } catch (error) {
    console.error("Error fetching document:", error);
    return null;
  }
};

export const getCollection = async <T = DocumentData>(uid: string, path: string): Promise<T[]> => {
  try {
    const colRef = collection(db, getCollectionPath(uid, path));
    const querySnapshot = await getDocs(colRef);
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as T));
  } catch (error) {
    console.error("Error fetching collection:", error);
    return [];
  }
};

export const setDocument = async <T extends { [x: string]: any }>(uid: string, path: string, docId: string, data: T): Promise<boolean> => {
  try {
    const docRef = doc(db, getCollectionPath(uid, path), docId);
    await setDoc(docRef, data, { merge: true });
    return true;
  } catch (error) {
    console.error("Error setting document:", error);
    return false;
  }
};

export const addDocument = async <T extends { [x: string]: any }>(uid: string, path: string, data: T): Promise<string | null> => {
  try {
    const colRef = collection(db, getCollectionPath(uid, path));
    const docRef = await addDoc(colRef, data);
    return docRef.id;
  } catch (error) {
    console.error("Error adding document:", error);
    return null;
  }
};

export const updateDocument = async <T extends { [x: string]: any }>(uid: string, path: string, docId: string, data: Partial<T>): Promise<boolean> => {
  try {
    const docRef = doc(db, getCollectionPath(uid, path), docId);
    await updateDoc(docRef, data as any);
    return true;
  } catch (error) {
    console.error("Error updating document:", error);
    return false;
  }
};

export const deleteDocument = async (uid: string, path: string, docId: string): Promise<boolean> => {
  try {
    const docRef = doc(db, getCollectionPath(uid, path), docId);
    await deleteDoc(docRef);
    return true;
  } catch (error) {
    console.error("Error deleting document:", error);
    return false;
  }
};
