import {
  updateShipment,
} from "../services/shipmentService";

import {
  createNotification,
} from "../services/notificationService";

import {
  createLog,
} from "../services/activityLogService";

import {
  sendShipmentEmail,
} from "../services/emailService";

export const updateShipmentWithNotification =
  async (
    shipment,
    updateData
  ) => {
    try {
      const currentData = shipment;

      const history = [
        ...(currentData.history || []),
      ];

      const route = [
        ...(currentData.route || []),
      ];

      const locationChanged =
        updateData.currentLocation &&
        updateData.currentLocation !==
          currentData.currentLocation;

      const statusChanged =
        updateData.status &&
        updateData.status !==
          currentData.status;

      if (
        statusChanged ||
        locationChanged
      ) {
        history.push({
          status:
            updateData.status ||
            currentData.status,

          location:
            updateData.currentLocation ||
            currentData.currentLocation,

          timestamp:
            new Date().toISOString(),
        });
      }

      if (locationChanged) {
  await createLog(
    "Location Updated",
    `${shipment.trackingNumber} → ${updateData.currentLocation}`
  );
}

      // Add checkpoint to route
      if (
        locationChanged &&
        !route.includes(
          updateData.currentLocation
        )
      ) {
        route.push(
          updateData.currentLocation
        );
      }

      const updatedShipment = {
        ...updateData,
        route,
        history,
      };

      await updateShipment(
        shipment.id,
        updatedShipment
      );

      if (
        statusChanged ||
        locationChanged
      ) {
        await createNotification({
          userId:
            shipment.userId || "",

          trackingNumber:
            shipment.trackingNumber,

          status:
            updateData.status ||
            shipment.status,

          message: locationChanged
            ? `Shipment moved to ${updateData.currentLocation}`
            : `Shipment status updated to ${updateData.status}`,
        });
      }

      await sendShipmentEmail({
  customerEmail:
    shipment.customerEmail,

  customerName:
    shipment.receiverName ||
    "Customer",

  trackingNumber:
    shipment.trackingNumber,

  status:
    updateData.status ||
    shipment.status,

    location:
      updateData.currentLocation ||
      shipment.currentLocation,
});

      await createLog(
  "Status Updated",
  `${shipment.trackingNumber} → ${
    updateData.status ||
    shipment.status
  }`
);

      return true;
    } catch (error) {
      console.error(
        "Shipment update failed:",
        error
      );

      throw error;
    }
  };