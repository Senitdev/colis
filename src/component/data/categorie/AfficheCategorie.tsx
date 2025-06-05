// Definition: Ce composant permet d'afficher les catégories
import Link from "next/link.js";
import {categorie} from "./categorie.js";
import { useState } from "react";
export default function AfficheCategorie() {
  const[visibleDetails,setVisibleDetails]=useState(false);
  
  return (
        <div>
          <ul className="flex flex-col items-between p-2 m-3 gap-1">
            {categorie.map((elt, index) => (
              <li key={index} className="text-sm/6 font-sans font-Tahoma hover:text-orange-200 hover:curosr-pointer" onMouseOver={()=>setVisibleDetails(true)}><Link href={elt.url}>{elt.name}</Link></li>
            ))} 
          </ul>
          <div>
            {/* 
           { visibleDetails===true &&  <Detailscategorie/>
          
          }
           */}
        </div>
        </div>

         
    )
}

