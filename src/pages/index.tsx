import Header from "@/component/Header";
import AfficheCadre from "@/component/home/AfficheCadre";
import axios from "axios";
import { Home, Transgender } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
interface shipment {
    customerName: string;
    status: string;  
  };
export default function HomePage() {
  const[shipment,setShipment]=useState<shipment | null>(null);
  const[shipmentId,setShipmentId]=useState('');
   const backendUrl = 'http://localhost:8080/api/v1'; // Modifier selon ton backend
  const fetchShipment = async () => {
    try {
      const res = await axios.get(`${backendUrl}/shipment/${shipmentId}`);
      setShipment(res.data);
    } catch (err) {
    
      setShipment(null);
    }
  };
  const HandleClic=()=>{
  
  }
  return (
    <>
      <Header />
      <main className="pt-20 px-4 mt-5 text-center flex flex-col">
        <span className="text-3xl font-bold">Suivez vos colis en temps réel</span><br />
          <span className="text-lg text-gray-600">Suivis universel de colis</span><br />
          <span className="text-lg text-gray-600">Plus de 1000 transporteurs supportés</span>
        <div className="flex justify-center w-full mt-5 mb-5">
          <div className="flex items-center justify-center w-full md:w-1/2 lg:w-1/3">

         <input
          type="text"
          placeholder="Rechercher un colis..."
          className="border border-gray-300 rounded-lg px-4 py-2  w-full  w-64 md:w-200 lg:w-1/2"
          onChange={(e)=>setShipmentId(e.target.value)}
          required
          />
         <button  onClick={fetchShipment}  className="ml-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">Suivre mon colis</button>
        
        </div>
        <div className="flex items-center  justify-center w-full md:w-1/2 lg:w-1/3">
                          <Image
                            src="/assets/homebanner.png" // chemin vers ton logo dans /public
                            alt="Logo"
                            width={500}
                            height={100}
                            className="rounded"
                          />
        </div>
        </div>
          {/*Resultat cherche Colis */}
         {shipment && shipmentId && (
        <div className="w-1/2 top-5">
          <div className='bg-blue-100  rounded-lg shadow-md'>
          <h3>colis</h3>
          <p><strong>Client :</strong> {shipment.customerName}</p>
          <p style={{ marginTop: '10px' ,padding: '8px'}}><strong>Statut :</strong> {shipment.status}</p>
          </div>
          </div>
           )
           }
     <span className="text-3xl font-bold ">Expédiez vos colis en toute tranquillité</span>
       <AfficheCadre />
      </main>
    </>
  )
}
HomePage.getLayout = (page: React.ReactElement) => page;
// This function allows you to define a custom layout for the home page.