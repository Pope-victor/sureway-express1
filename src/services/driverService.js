import { db } from "../firebase";

import {
  collection,
  addDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  doc,
} from "firebase/firestore";

const driverRef =
  collection(db, "drivers");

export const createDriver =
  async (driver) => {
    return addDoc(
      driverRef,
      driver
    );
  };

export const getDrivers =
  async () => {
    const snapshot =
      await getDocs(driverRef);

    return snapshot.docs.map(
      (doc) => ({
        id: doc.id,
        ...doc.data(),
      })
    );
  };

export const updateDriver =
  async (id, data) => {
    return updateDoc(
      doc(db, "drivers", id),
      data
    );
  };

export const deleteDriver =
  async (id) => {
    return deleteDoc(
      doc(db, "drivers", id)
    );
  };