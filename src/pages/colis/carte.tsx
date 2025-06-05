import dynamic from 'next/dynamic';
import { useState } from 'react';
const ShipmentMap = dynamic(() => import('@/component/colis/ShipmentMap'), {
  ssr: false,
});
export default function ShipmentDetails() {
  const shipment = {
    id: 'SHIP123456789',
    latitude: 14.8054935873741, // Exemple : Paris
    longitude: -16.865213464366857,
  };
  return (
      <ShipmentMap
        latitude={shipment.latitude}
        longitude={shipment.longitude}
        shipmentId={shipment.id}
      />
  );
}
