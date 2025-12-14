export type LatLng = {
  lat: number;
  lng: number;
};

export type locationProps = {
  id: string;
  name: string;
  position: [number, number];
};

export type LeafletMapInnerProps = {
  locations: locationProps[];
  center?: [number, number];
  zoom?: number;
  style?: React.CSSProperties;
};
