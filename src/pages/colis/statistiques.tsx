import axios from "axios";
import { useEffect, useState } from "react";
interface Stats {
    transit: number;
    delivery: number;
    failure: number;
    total: number;
}

export default function StatisticsPage() {
    const [stats, setStats] = useState<Stats>();
    useEffect(() => {
        axios.get('http://localhost:8080/api/v1/shipment/stats')
            .then(response => {
                const data = response.data;
                 setStats(response.data);
                 
                // Exemple de structure de données attendue
            })
            .catch(error => {
                console.error("Erreur lors de la récupération des statistiques :", error);
            });
        }, []);
    return (
        <div>
            <h1 className="text-3xl font-bold text-center">Statistics</h1>
           <div className="flex flex-row justify-center items-center flex-wrap">
        <div className="card bg-blue-400 shadow-md h-30 rounded-lg p-2 m-5 ">
        <div className="card-header">Total colis</div>
        <div className="card-body">
          <p className="text-lg font-semibold text-center">{stats?.total}</p>
        </div>
      </div>

       <div className="card bg-green-200 shadow-md h-30 rounded-lg p-2 m-5 ">
        <div className="card-header">Colis livrés</div>
        <div className="card-body">
          <p className="text-lg font-semibold text-center">{stats?.delivery}</p>
        </div>
      </div>

      <div className="card bg-green-400 shadow-md rounded-lg h-30 p-2 m-5">
        <div className="card-header">En cours de livraison</div>
        <div className="card-body">
          <p className="text-lg font-semibold text-center"> {stats?.transit}</p>
        </div>
        </div>
        <div className="card bg-red-400 shadow-md rounded-lg h-30 p-2 m-5">
        <div className="card-header">Echec de livraison</div>
        <div className="card-body">
          <p className="text-lg font-semibold text-center"> {stats?.failure}</p>
        </div>
        </div>
        </div>
        </div>
    );
}