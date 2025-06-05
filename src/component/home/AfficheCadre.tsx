import { HomeIcon } from "@heroicons/react/24/outline";
import Image from "next/image";
export default function AfficheCadre() {
const DataItem=[
      {
        id: 1,
        title: "Réduire le WISMO (Où est ma commande ?)",
        description: "Moins de demandes clients pour gagner du temps et réduire les coûts.",
         icone:HomeIcon, 
    },
     {
        id: 2,
        title: "Augmenter la fidélité des clients",
        description: "Stimulez les ventes récurrentes grâce à une expérience post-achat de classe mondiale",
         icone:HomeIcon, 
    },
     {
        id: 3,
        title: "Réduire la perte de colis",
        description: "Grâce à un suivi inter-transporteurs efficace et ponctuel.",
         icone:HomeIcon, 
    },
     {
        id: 4,
        title: "Augmenter la satisfaction des clients",
        description: "Assurez la satisfaction client grâce à un suivi précis des livraisons.",
         icone:HomeIcon, 
    },
     {
        id: 5,
        title: "Améliorer l'image de marque",
        description: "Renforcez la visibilité et l'image de marque grâce à des outils de suivi et de notification personnalisables.",
         icone:HomeIcon, 
    },
     {
        id: 6,
        title: "Integration rapide",
        description: "Rapide, facile et prêt à l'emploi, avec un support expert disponible",
         icone:HomeIcon, 
    }
    ];
    return (
        <>
        <div className="flex flex-row  flex-wrap">
            {DataItem.map((item,index) => (
                <div className="w-1/2">
                <div key={index} className="m-5 p-4 rounded shadow h-30">
                    <div className="flex flex-row ml-4">
                    <item.icone className="w-6 m-2" />
                    <h3 className="font-bold text-align-left mt-2 text-blue-600"> {item.title}</h3>
                    </div>
                    <p className="text-justify m-2">{item.description}</p>
                </div>
                </div>
            ))}
            
            <div className="w-500 p-5">
                <Image
                src="/assets/dashbordshipment.PNG" // chemin vers ton logo dans /public
                alt="Logo Dashboard"
                width={1500}
                height={1500}
                 className="rounded"
                />
            </div>
              {/* FOOTER */}
      
        </div>
        <footer className="bg-blue-600 text-center text-sm text-white py-4">
        © {new Date().getFullYear()}Tracking Colis. Tous droits réservés.
      </footer>
        </>
    );            
}
