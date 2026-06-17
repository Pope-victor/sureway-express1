import { db } from "../firebase";

import {
  collection,
  addDoc,
  getDocs,
  updateDoc,
  doc,
} from "firebase/firestore";

const quoteRef =
  collection(db, "quotes");

export const createQuote =
  async (data) => {
    return await addDoc(
      quoteRef,
      data
    );
  };

export const getQuotes =
  async () => {
    const snapshot =
      await getDocs(quoteRef);

    return snapshot.docs.map(
      (doc) => ({
        id: doc.id,
        ...doc.data(),
      })
    );
  };

export const updateQuoteStatus =
  async (
    id,
    status
  ) => {
    const ref = doc(
      db,
      "quotes",
      id
    );

    return await updateDoc(
      ref,
      { status }
    );
  };