export default function ColisPage() {
  return (
    <div>
     
      <div className="flex flex-col gap-4 w-1/2 mx-auto mt-10">
       <h1 className="text-3xl font-bold">Tracking Colis</h1>
        <input 
          className="border border-gray-300 p-2 rounded-lg w-full"
          type="text"
          placeholder="Entrez le numéro de colis"
        />
        <button className="bg-blue-500 text-white p-2 rounded-lg w-full hover:bg-blue-600 transition duration-200 hover:cursor-pointer">
          Rechercher colis
        </button>
      </div>
    </div>
  );
}