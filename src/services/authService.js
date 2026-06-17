import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "firebase/auth";

import { auth } from "../firebase";
import { createUserProfile } from "./userService";

// REGISTER USER
export const registerUser = async (email, password, fullName) => {
  const userCredential = await createUserWithEmailAndPassword(
    auth,
    email,
    password
  );

  await createUserProfile(userCredential.user, fullName);

  return userCredential.user;
};

// LOGIN USER
export const loginUser = async (email, password) => {
  const userCredential = await signInWithEmailAndPassword(
    auth,
    email,
    password
  );

  return userCredential.user;
};

// LOGOUT USER
export const logoutUser = async () => {
  return await signOut(auth);
};

// AUTH STATE LISTENER
export const listenToAuthChanges = (callback) => {
  return onAuthStateChanged(auth, callback);
};