"use client";
import React, { useState } from "react";
import { MapContainer, Marker, TileLayer } from "react-leaflet";
import L, { MarkerCluster } from "leaflet";
import MarkerClusterGroup from "react-leaflet-cluster";
import MapIcon from "../app/assets/images/marker-icon.png";
import "leaflet/dist/leaflet.css";

const customIcon = new L.Icon({
  iconUrl: MapIcon.src,
  iconSize: new L.Point(40, 47),
});

// NOTE: iconCreateFunction is running by leaflet, which is not support ES6 arrow func syntax
// eslint-disable-next-line
const createClusterCustomIcon = function (cluster: MarkerCluster) {
  return L.divIcon({
    html: `<span>${cluster.getChildCount()}</span>`,
    className: "custom-marker-cluster",
    iconSize: L.point(33, 33, true),
  });
};

function ClusterMap() {
  const [dynamicPosition, setPosition] = useState<L.LatLngExpression>([
    41.051687, 28.987261,
  ]);
  return (
    <div>
      <h1>Custom Marker Cluster</h1>
      <button
        onClick={() => {
          setPosition([40.051687, 28.987261]);
        }}
      >
        Rerender Marker
      </button>
      <MapContainer
        style={{ height: "500px" }}
        center={[38.9637, 35.2433]}
        zoom={4}
        zoomSnap={0.5}
        scrollWheelZoom={true}
        zoomAnimation={true}
        markerZoomAnimation={true}
        preferCanvas={false}
      >
        <TileLayer
          attribution='&copy; <a href="http://osm.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MarkerClusterGroup
          animate={true}
          animateAddingMarkers={true}
          removeOutsideVisibleBounds={false}
          zoomToBoundsOnClick={true}
          onClick={(e) => console.log("onClick", e)}
          iconCreateFunction={createClusterCustomIcon}
          maxClusterRadius={150}
          spiderfyOnMaxZoom={true}
          polygonOptions={{
            fillColor: "#ffffff",
            color: "#f00800",
            weight: 5,
            opacity: 1,
            fillOpacity: 0.8,
          }}
          showCoverageOnHover={true}
        >
          <Marker position={[36.668754, 29.104185]} icon={customIcon} />
          <Marker position={[40.587613, 36.944535]} icon={customIcon} />
          <Marker position={[40.614681, 43.121517]} icon={customIcon} />
          <Marker position={[38.357641, 38.328708]} icon={customIcon} />
          <Marker
            position={dynamicPosition}
            title="a title  as asd2"
            icon={customIcon}
          />
          <Marker position={[39.931841, 32.876713]} icon={customIcon} />
        </MarkerClusterGroup>
      </MapContainer>
    </div>
  );
}

export default ClusterMap;
