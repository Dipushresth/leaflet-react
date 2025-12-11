// components/LeafletMap.tsx
"use client";

import dynamic from "next/dynamic";

const LeafletMap = dynamic(() => import("./LeafletMapInner"), {
  ssr: false,
});

export default LeafletMap;
