import { useCallback, useMemo, useRef, useState } from "react";
import { Marker, Popup } from "react-leaflet";
import type { LatLngExpression } from "leaflet";


type DraggableMarkerProps = {
  pos: LatLngExpression;
  onMove: (pos: [number, number]) => void;
};

export const DraggableMarker = ({ pos, onMove }: DraggableMarkerProps) => {
    const [markerPos, setMarkerPos] = useState<[number, number]>([51.505, -0.09]);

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
    >
      <Popup minWidth={90}>
        <span>Marker is draggable</span>
      </Popup>
    </Marker>
  );
};

//   const toggleDraggable = useCallback(() => {
//     setDraggable((d) => !d);
//   }, []);
