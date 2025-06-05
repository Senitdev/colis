import ShipmentDetails from "@/component/colis/ShipmentDetails";
import axios from "axios";
import { Ship } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { use, useEffect, useState } from "react";
interface Shipment {
    customerName: string;
    address: string;
    status: string;
    email: string;
    timestamp: string;
    latitude:number;
    longitude:number;

    }

export default function SuivisColisPage(){
    const searchparams = useSearchParams();
    const trackingNumber = searchparams.get('trackingNumber');
     const[loading, setLoading] = useState(true);
    let id:12;
    const [shipment, setShipment] = useState<Shipment>();
     useEffect(() => {
        const fetchData = async () => {
          try {
            const res = await axios.get(`http://localhost:8080/api/v1/shipment/${trackingNumber}`);
            setShipment(res.data);
            setLoading(false);
          } catch (err) {
            console.log(err);
          }
        };
        fetchData();
      }, [trackingNumber]);
    return<div>  
      {loading && <div className="flex items-center justify-center w-full h-full py-8">Chargement en cours...</div>}
            <h1 className="text-1xl font-bold">Tracking Colis <b>customerName</b> : {shipment?.customerName},{shipment?.address} <b>email : {shipment?.email}</b> </h1>
            <p>status : {shipment?.status} </p>
          <ShipmentDetails idPros="110363573002860" latitudePros={14.790971423856105} longitudePros={-16.93791205500486}/>  
  
        </div>
         
}