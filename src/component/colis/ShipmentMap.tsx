'use client';

import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { useEffect } from 'react';

// 🛑 Fix de l’icône par défaut de Leaflet (sinon elle ne s’affiche pas)
delete (L.Icon.Default.prototype as any )._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

type ShipmentMapProps = {
  latitude: number;
  longitude: number;
  shipmentId: string;
};

export default function ShipmentMap({ latitude, longitude, shipmentId }: ShipmentMapProps) {
  return (
    <div style={{ height: '400px', width: '100%', marginTop: '20px' }}>
      <MapContainer center={[latitude, longitude]} zoom={13} scrollWheelZoom={true} style={{ height: '100%', width: '100%' }}>
        <TileLayer
          attribution='&copy; OpenStreetMap'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={[latitude, longitude]}>
          <Popup>
            Colis : <strong>{shipmentId}</strong>
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}
