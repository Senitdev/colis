import ListColis from "@/component/shipment/ListColis";

export default function TestPage() {
      const liste=[
        {
            id:1,
            libelle:"fatou"
        },
         {
            id:2,
            libelle:"Abdou"
        },
         {
            id:3,
            libelle:"Moussa"
        }
    ]
    return (
        <div>
            <h1>Colis</h1>
            <p>Colis component content goes here.</p>
            <ListColis tabColis={liste}/>
        </div>
    );
}