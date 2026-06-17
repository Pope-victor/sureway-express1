import { db } from "../firebase";

import {
  collection,
  addDoc,
  getDocs,
  orderBy,
  query,
} from "firebase/firestore";

const logsRef =
  collection(db, "activityLogs");

export const createLog = async (
  action,
  details
) => {
  return addDoc(logsRef, {
    action,
    details,
    createdAt: new Date(),
  });
};

export const getLogs = async () => {
  const q = query(
    logsRef,
    orderBy("createdAt", "desc")
  );

  const snapshot =
    await getDocs(q);

  return snapshot.docs.map(
    (doc) => ({
      id: doc.id,
      ...doc.data(),
    })
  );
};