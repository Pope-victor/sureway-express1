import { db } from "../firebase";

import {
  doc,
  setDoc,
  getDoc,
  getDocs,
  collection,
} from "firebase/firestore";

/* ---------------- CREATE USER PROFILE ---------------- */
export const createUserProfile = async (
  user,
  fullName = ""
) => {
  return await setDoc(
    doc(db, "users", user.uid),
    {
      uid: user.uid,
      email: user.email,
      fullName,
      role: "customer",
      createdAt:
        new Date().toISOString(),
    }
  );
};

/* ---------------- GET USER ROLE ---------------- */
export const getUserRole = async (uid) => {
  const ref = doc(db, "users", uid);
  const snap = await getDoc(ref);

  return snap.exists()
    ? snap.data().role
    : null;
};

/* ---------------- GET ALL USERS ---------------- */
export const getAllUsers = async () => {
  const snapshot = await getDocs(
    collection(db, "users")
  );

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
};

/* ---------------- UPDATE USER ROLE ---------------- */
export const updateUserRole = async (
  uid,
  role
) => {
  return await setDoc(
    doc(db, "users", uid),
    { role },
    { merge: true }
  );
};