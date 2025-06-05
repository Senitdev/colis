export default function CadreItem({titre,description,icone}: {titre:string ,description:string,icone:string}){
    return (
     <div className="card bg-white shadow-md rounded-lg p-4 m-4 w-full md:w-1/3 lg:w-1/4">
        <div className="card-header flex items-center mb-4">
            <img src={icone} alt="Icon" className="w-8 h-8 mr-2" />
            <h3 className="text-xl font-semibold">{titre}</h3>
        </div>
       <div className="card-body">
            <p className="text-gray-700">{description}</p>
        </div>
     </div>    
    );
}