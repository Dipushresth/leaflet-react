import { useCallback, useMemo, useRef, useState } from "react";
import { Marker, Popup } from "react-leaflet";
import type { LatLngExpression } from "leaflet";

type Location = {
  id: string;
  name: string;
  position: [number, number];
};

const locations: Location[] = [
  { id: "1", name: "Store A", position: [51.505, -0.09] },
  { id: "2", name: "Store B", position: [51.51, -0.1] },
  { id: "3", name: "Store C", position: [51.49, -0.08] },
];


export const MultipleMarkler = ({ pos, onMove }: DraggableMarkerProps) => {
    const [markerPos, setMarkerPos] = useState<[number, number]>([51.505, -0.09]);

    return (
    // <Marker
    //   position={pos}
    //   draggable
    //   autoPan
    //   eventHandlers={{
    //     moveend: (event) => {
    //       onMove([event.target.getLatLng().lat, event.target.getLatLng().lng]);
    //     },
    //   }}
    // >
    //   <Popup minWidth={90}>
    //     <span>Marker is draggable</span>
    //   </Popup>
    // </Marker>
    {locations.map((loc) => (
  <Marker key={loc.id} position={loc.position}>
    <Popup>{loc.name}</Popup>
  </Marker>
))}
  );
};

//   const toggleDraggable = useCallback(() => {
//     setDraggable((d) => !d);
//   }, []);
