'use client';
import { Client } from "@stomp/stompjs";
import { useEffect, useState } from "react"
import SockJS from "sockjs-client";
import CardStream from "@/component/colis/CardStream";
import axios from "axios";
const NotificationOrder=()=>{
   const [Orders,setOrders]=useState([]);
   const [loading,setLoading]=useState(true);
  
   useEffect(()=>{
       const socket=new SockJS('http://localhost:8080/api/v1/ws');
       const client=new Client({
        webSocketFactory:()=>socket,
        onConnect:()=>{
            console.log('✅ Connecté au WebSocket');
            client.subscribe('/topic/update',(message)=>{
                const order=JSON.parse(message.body);
                setLoading(false);
                console.log('Nouvelle commande reçue:', order);
                setOrders((prevOrders)=>[...prevOrders,order]);
            })
        }
       });
       client.activate();
        return ()=>{
            client.deactivate();
        }
    },[]);
          
    return (
        <div className="flex flex-row justify-center items-center flex-wrap"> 
       {loading && <div className="text-center text-gray-500">En attente des colis ...</div>}
        {Orders.map((order, index) => (
        <CardStream  shipmentId={order.shipmentId} status={order.status}  address={order.address} timestamp={order.timestamp}/>
        ))}
    </div>
    )
}

export default NotificationOrder;