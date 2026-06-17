import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
} from "react-leaflet";

function ShipmentMap({
  currentLocation,
}) {

  const route = [
    [18.9712, -72.2852], // Haiti
    [40.7128, -74.0060], // Hub
    [41.9028, 12.4964],  // International Hub
    [31.9686, -99.9018], // Texas
  ];

  return (
    <div className="bg-white rounded-lg shadow p-6 mb-6">

      <h2 className="text-xl font-bold mb-4">
        Live Shipment Map
      </h2>

      <MapContainer
        center={route[0]}
        zoom={3}
        style={{
          height: "500px",
          width: "100%",
        }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {route.map(
          (position, index) => (
            <Marker
              key={index}
              position={position}
            >
              <Popup>
                Checkpoint {index + 1}
              </Popup>
            </Marker>
          )
        )}

        <Polyline
          positions={route}
        />
      </MapContainer>

    </div>
  );
}

export default ShipmentMap;