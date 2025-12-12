// components/LeafletMapInner.tsx
"use client";

import {
  Circle,
  FeatureGroup,
  LayerGroup,
  LayersControl,
  MapContainer,
  Marker,
  Popup,
  Rectangle,
  TileLayer,
  useMapEvents,
} from "react-leaflet";
import { LatLngExpression, LatLngBoundsExpression, latLng } from "leaflet";
import { useCallback, useMemo, useRef, useState } from "react";
import "leaflet/dist/leaflet.css";
import { DraggableMarker } from "./DraggableMarker";

// function LocationMarker() {
//   const [position, setPosition] = useState<LatLngExpression | null>(null);

//   const map = useMapEvents({
//     click() {
//       map.locate();
//     },
//     locationfound(e) {
//       setPosition(e.latlng);
//       map.flyTo(e.latlng, map.getZoom());
//     },
//   });

//   return position === null ? null : (
//     <Marker position={position}>
//       <Popup>You are here</Popup>
//     </Marker>
//   );
// }

// function DraggableMarker(){
//       const [draggable, setDraggable] = useState(false);
//   const [position, setPosition] = useState(center);
//   const markerRef = useRef(null);
//   const eventHandlers = useMemo(() => ({
//     dragend() {
//       const marker = markerRef.current;
//       if (marker != null) {
//         setPosition(marker.getLatLng());
//       }
//     },
//   }));

//   const toggleDraggable = useCallback(() => {
//     setDraggable((d) => !d);
//   }, []);
// }

type locationProps = {
  id: string;
  name: string;
  position: [number, number];
};
const locations: locationProps[] = [
  { id: "1", name: "Kathmandu", position: [27.7172, 85.324] },
  { id: "2", name: "Pokhara", position: [28.2096, 83.9856] },
  { id: "3", name: "Chitwan", position: [27.6843, 84.43] },
];
type DraggableMarkerProps = {
  pos: LatLngExpression;
  onMove: (pos: [number, number]) => void;
};
function LocationMarker({ pos, onMove }: DraggableMarkerProps) {
  return (
    <Marker
      position={pos}
      draggable
      autoPan
      eventHandlers={{
        moveend: (event) => {
          onMove([event.target.getLatLng().lat, event.target.getLatLng().lng]);
        },
      }}
    />
  );
}
const LeafletMapInner = () => {
  const [markerPos, setMarkerPos] = useState<[number, number]>([51.505, -0.09]);

  return (
    <>
      {/* <MapContainer
        center={[51.505, -0.09]}
        zoom={13}
        maxZoom={18}
        style={{ height: "500px", width: "100%" }}
        bounceAtZoomLimits={false}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="http://osm.org/copyright">OpenStreetMap</a> contributors'
        />
        <DraggableMarker onMove={setMarkerPos} pos={markerPos} />
      </MapContainer>
      <p>lat: {markerPos[0]}</p>
      <p>lng: {markerPos[1]}</p> */}
      <MapContainer
        center={[28.3949, 84.124]} // Center of Nepal
        zoom={7} // Good zoom to show Kathmandu, Pokhara, Chitwan
        style={{ height: "400px", width: "100%" }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="&copy; OpenStreetMap contributors"
        />

        {locations.map((loc) => (
          <Marker key={loc.id} position={loc.position}>
            <Popup>{loc.name}</Popup>
          </Marker>
        ))}
      </MapContainer>
    </>
  );
};

export default LeafletMapInner;
 