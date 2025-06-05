import Image from "next/image";
import {DetailsCategorie} from "./titre.js";
export default function CadreEnvedette(){
 const titre="Wadiale Korité";
 return<div className="h-80  w-320 bg-white rounded-2xl flex-col items-center p-2 ml-2">
       <div className="h-12 w-full bg-green-300">
        <div className="text-center text-lg/12 uppercase">{titre}</div>
        </div>
       <ul className="flex flex-row items-beetween m-2 gap-2 justify-center">
        {
        DetailsCategorie.map((elt,index)=>(
            <li key={index} className="max-w-70 w-70 h-35 rounded-2xl box-shadow-lg bg-red-300"><Image src={elt.image} alt="Image en vedette" width={250} height={150}></Image><br/><span className="font-Tahoma">{elt.titre}</span></li>
        ))
        }
       </ul>
       </div>
}