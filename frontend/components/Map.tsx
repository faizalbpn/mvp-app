import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import React from "react";
export default function Map({ reports }: any) {
  const center = reports && reports.length ? [reports[0].lat || 0, reports[0].lng || 0] : [0, 0];
  return (
    <MapContainer center={center} zoom={5} style={{ height: "100%" }}>
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      {reports?.map((r: any) =>
        r.lat && r.lng ? (
          <Marker position={[r.lat, r.lng]} key={r.id}>
            <Popup>
              <strong>{r.title}</strong>
              <div>{r.description}</div>
            </Popup>
          </Marker>
        ) : null
      )}
    </MapContainer>
  );
}
