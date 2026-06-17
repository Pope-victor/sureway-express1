import { storage } from "../firebase";

import {
  ref,
  uploadBytes,
  getDownloadURL,
} from "firebase/storage";

export const uploadShipmentDocument =
  async (
    trackingNumber,
    file
  ) => {
    const storageRef = ref(
      storage,
      `shipments/${trackingNumber}/${file.name}`
    );

    await uploadBytes(
      storageRef,
      file
    );

    return await getDownloadURL(
      storageRef
    );
  };