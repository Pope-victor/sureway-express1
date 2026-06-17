import { db } from "../firebase";

import {
  collection,
  addDoc,
  getDocs,
  updateDoc,
  doc,
  query,
  where,
} from "firebase/firestore";

const ticketRef =
  collection(db, "tickets");

/* ==============================
   CREATE TICKET
================================ */
export const createTicket = async (
  data
) => {
  return await addDoc(
    ticketRef,
    {
      ...data,

      status: "Open",

      priority:
        data.priority || "Normal",

      createdAt:
        new Date().toISOString(),

      updatedAt:
        new Date().toISOString(),
    }
  );
};

/* ==============================
   GET ALL TICKETS (ADMIN)
================================ */
export const getTickets =
  async () => {
    const snapshot =
      await getDocs(ticketRef);

    return snapshot.docs.map(
      (doc) => ({
        id: doc.id,
        ...doc.data(),
      })
    );
  };

/* ==============================
   GET CUSTOMER TICKETS
================================ */
export const getUserTickets =
  async (userId) => {
    const q = query(
      ticketRef,
      where(
        "userId",
        "==",
        userId
      )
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

/* ==============================
   UPDATE STATUS
================================ */
export const updateTicket =
  async (id, status) => {
    return await updateDoc(
      doc(db, "tickets", id),
      {
        status,

        updatedAt:
          new Date().toISOString(),
      }
    );
  };

/* ==============================
   ASSIGN ADMIN RESPONSE
================================ */
export const replyToTicket =
  async (
    id,
    adminReply
  ) => {
    return await updateDoc(
      doc(db, "tickets", id),
      {
        adminReply,

        updatedAt:
          new Date().toISOString(),
      }
    );
  };