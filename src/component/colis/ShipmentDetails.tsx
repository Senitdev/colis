import dynamic from 'next/dynamic';
const ShipmentMap = dynamic(() => import('./ShipmentMap'), {
  ssr: false,
});
type ShipmentPros ={
    idPros:string,
    longitudePros:number,
    latitudePros:number
}
export default function ShipmentDetails({idPros,latitudePros,longitudePros}:ShipmentPros) {
  const shipment = {
    id: idPros,
    latitude: latitudePros, // Exemple : Paris
    longitude:longitudePros
  };
  return (
    <div>
      <h2>Détail du colis : {shipment.id}</h2>
      <ShipmentMap
        latitude={shipment.latitude}
        longitude={shipment.longitude}
        shipmentId={shipment.id}
      />
    </div>
  );
}
