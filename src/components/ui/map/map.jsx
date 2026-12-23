import styles from "./map.module.css";
import { useContext } from "react";
import { ContextProvider } from "../../../context/context";
import "leaflet/dist/leaflet.css";

import { MapContainer, TileLayer, CircleMarker, Popup } from "react-leaflet";

import { locations } from "../../../data/screens/locations";

export default function Map() {
  const { selectedLocation } = useContext(ContextProvider);

  return (
    <MapContainer
      className={styles.map}
      bounds={locations.map((location) => location.position)}
      boundsOptions={{ padding: [30, 30] }}
      scrollWheelZoom={false}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {locations.map((location) => (
        <CircleMarker
          key={location.name}
          center={location.position}
          radius={selectedLocation === location.name ? 12 : 6}
          pathOptions={{
            color: selectedLocation === location.name ? "#e8ed34" : "#354f89",
            fillColor: "#354f89",
            fillOpacity: 1,
            weight: 3,
          }}
        >
          <Popup>{location.name}</Popup>
        </CircleMarker>
      ))}
    </MapContainer>
  );
}
