import { db } from "../firebase";
import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
  doc,
  updateDoc,
  deleteDoc,
} from "firebase/firestore";

import { onSnapshot } from "firebase/firestore";

const shipmentsRef = collection(db, "shipments");

export const createShipment = async (data) => {
  return await addDoc(shipmentsRef, data);
};

export const trackShipment = async (trackingNumber) => {
  const q = query(
    shipmentsRef,
    where("trackingNumber", "==", trackingNumber)
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
};

export const getShipments = async () => {
  const snapshot = await getDocs(shipmentsRef);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
};

export const updateShipment = async (id, updateData) => {
  const ref = doc(db, "shipments", id);

  return await updateDoc(ref, updateData);
};

export const deleteShipment = async (id) => {
  const ref = doc(db, "shipments", id);

  return await deleteDoc(ref);
};

export const getUserShipments = async (userId) => {
  const q = query(
    shipmentsRef,
    where("userId", "==", userId)
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
};

export const listenToShipment = (
  trackingNumber,
  callback
) => {
  const q = query(
    shipmentsRef,
    where(
      "trackingNumber",
      "==",
      trackingNumber
    )
  );

  return onSnapshot(q, (snapshot) => {
    const data = snapshot.docs.map(
      (doc) => ({
        id: doc.id,
        ...doc.data(),
      })
    );

    callback(data[0] || null);
  });
};

export const listenToUserShipments = (
  userId,
  callback
) => {
  const q = query(
    shipmentsRef,
    where("userId", "==", userId)
  );

  return onSnapshot(q, (snapshot) => {
    const shipments =
      snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

    callback(shipments);
  });
};