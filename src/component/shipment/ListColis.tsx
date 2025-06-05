
interface tabColis{
id:number;
libelle:string;
}

interface ListColisProps {
    tabColis: tabColis[];
}

function listColis ({tabColis}: ListColisProps){
  
    return (<div className="card w-96 bg-base-100 shadow-xl">
            <div className="card-body"> 
            <h2 className="card-title">Liste des colis</h2>
            <p>liste des colis</p>
            {tabColis.map((colis) => (
                <div key={colis.id} className="card bg-base-200 shadow-xl mb-2">
                <div className="card-body">
                    <h3 className="card-title">{colis.libelle}</h3>
                    <p>ID: {colis.id}</p>
                    <button className="btn btn-primary">Voir Détails</button>
                    </div>
                </div>
             ) )}
            </div>
    
        </div>
            )
}
export default listColis;