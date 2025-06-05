import { HomeIcon } from "@heroicons/react/24/outline";
export default function RessourcesPage(){
    const Items=[
        {
            id:1,
            libelle:"Documentation",
            icone:HomeIcon
        },
         {
            id:2,
            libelle:"Centre d'aide",
            icone:HomeIcon
        },
         {
            id:3,
            libelle:"Qui somme nous",
            icone:HomeIcon
        }
    ]
    return<div className="flex flex-col ml-15 py-15">
        {Items.map((item,index) => (
                <div className="">
                 <div key={index}>
                    <div className="flex flex-row">
                    <item.icone className="w-6 m-2" />
                    <h3 className="font-bold  mt-2 text-blue-600"> {item.libelle}</h3>
                    </div>
                </div>
                </div>
                  ))
                 }
    </div>
}