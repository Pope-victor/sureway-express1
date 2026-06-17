import { useState } from "react";
import {
  ref,
  uploadBytes,
  getDownloadURL,
} from "firebase/storage";

import { storage } from "../firebase";

import {
  updateShipment,
} from "../services/shipmentService";

function UploadDocument({
  shipment,
  onUploaded,
}) {
  const [uploading, setUploading] =
    useState(false);

  const handleUpload = async (
    e
  ) => {
    const file = e.target.files[0];

    if (!file) return;

    try {
      setUploading(true);

      const storageRef = ref(
        storage,
        `shipments/${shipment.trackingNumber}/${file.name}`
      );

      await uploadBytes(
        storageRef,
        file
      );

      const url =
        await getDownloadURL(
          storageRef
        );

      const documents = [
        ...(shipment.documents ||
          []),
        {
          name: file.name,
          url,
          uploadedAt:
            new Date().toISOString(),
        },
      ];

      await updateShipment(
        shipment.id,
        {
          documents,
        }
      );

      alert(
        "Document uploaded successfully"
      );

      onUploaded();
    } catch (error) {
      console.error(error);

      alert(
        "Upload failed"
      );
    } finally {
      setUploading(false);
    }
  };

  return (
    <div>
      <label className="bg-blue-600 text-white px-3 py-2 rounded cursor-pointer">
        {uploading
          ? "Uploading..."
          : "Upload"}

        <input
          type="file"
          hidden
          onChange={
            handleUpload
          }
        />
      </label>
    </div>
  );
}

export default UploadDocument;