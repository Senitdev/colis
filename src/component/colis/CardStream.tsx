import { useEffect, useState } from "react";

export default function CardStream({ shipmentId, status,address,timestamp}: { shipmentId: string; status: string; address:string ; timestamp: string }) {
    const [color, setColor] = useState("yellow");
    useEffect(() => {
        if (status === "IN_TRANSIT") {
            setColor("yellow");    
        } else if (status === "DELIVERED") {
            setColor("green");            
        } else if (status === "SHIPPED") {
            setColor("red");                
        } else {
            setColor("yellow");                 
        }
        }, [status]);

    return (
        <div className="flex flex-row justify-center items-center flex-wrap">
        <div className={`card bg-${color}-400 shadow-md h-30 rounded-lg p-2 m-5`}>
            <div className="card-header">{shipmentId}</div>
            <div className="card-body">
                <p className="text-lg font-semibold text-center">{status}</p>
                <p className="text-center">{address}</p>
                <p className="text-center">{new Date(timestamp).toLocaleString()}</p>
            </div>
        </div>
        </div>
    );
}