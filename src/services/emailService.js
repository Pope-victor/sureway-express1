import emailjs from "@emailjs/browser";

export const sendShipmentEmail = async ({
  customerEmail,
  customerName,
  trackingNumber,
  status,
  location,
}) => {
  return emailjs.send(
    "service_xsuf9i7",
    "template_kabliti",
    {
      customer_name: customerName,
      customer_email: customerEmail,
      tracking_number: trackingNumber,
      shipment_status: status,
      current_location: location,
    },
    "yntLuykRaPrzR4oQm"
  );
};

export const queueEmail = sendShipmentEmail;