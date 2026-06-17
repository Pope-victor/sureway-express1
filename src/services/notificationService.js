import { db } from "../firebase";
import {
  collection,
  addDoc,
  query,
  where,
  getDocs,
  onSnapshot,
  updateDoc,
  doc
} from "firebase/firestore";

const notifRef = collection(db, "notifications");

/* ---------------- CREATE NOTIFICATION ---------------- */
export const createNotification = async (data) => {
  return await addDoc(notifRef, {
    ...data,
    read: false,
    createdAt: new Date()
  });
};

/* ---------------- GET USER NOTIFICATIONS ---------------- */
export const getUserNotifications = async (userId) => {
  const q = query(notifRef, where("userId", "==", userId));

  const snapshot = await getDocs(q);

  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }));
};

/* ---------------- REAL-TIME LISTENER ---------------- */
export const listenToNotifications = (userId, callback) => {
  const q = query(notifRef, where("userId", "==", userId));

  return onSnapshot(q, (snapshot) => {
    const data = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));

    callback(data);
  });
};

/* ---------------- MARK AS READ ---------------- */
export const markAsRead = async (id) => {
  const ref = doc(db, "notifications", id);
  return updateDoc(ref, { read: true });
};