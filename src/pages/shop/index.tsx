import AfficheCategorie from "@/component/data/categorie/AfficheCategorie";
import HeaderOption from "@/component/headerItem/headerOption";
import CadreEnvedette from "@/component/vedette/cadreEnvedette";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
export default function ShopPage() {
    const[motCle, setMotCle] = useState();
  const titreLeft="JUMUA EDMARK";
 const titreCenter="PREPARER LA KORITE"
    const titreRight="JUMIA";
    const handleSearch = (e:any) => {
        e.preventDefault();                 
        setMotCle(e.target.value);
    };
const handleLogin = () => {
    console.log("login");
}

 return (
    <div className="flex flex-col bg-gray-200">
      <Image src={"/assets/headerImage.gif"} alt="Picture of the author" width={1700} height={500} />
      <div className="h-8 bg-gray-200 flex  items-center">
        <Image src={"/assets/etoile.png"} alt="Icone star " width={15} height={15} className="ml-12"></Image>
       <Link href="/" className="text-sm/6 m-2  text-orange-400 hover:underline">Vendez sur Jumia</Link>
      </div>
      {/*container principa*/}
      <div className="ml-40">
      <div className="flex items-center p-5 gap-4">
        <span className="text-3xl font-bold">{titreLeft}</span>
        <Image src={"/assets/etoile.png"} alt="Icone star " width={30} height={30} className=""></Image>
        {/*Formulaire de recherche*/}
        <input
          className="border border-gray-300 p-2 rounded-lg w-100 ml-10"
          placeholder="Rechercher un produit" value={motCle} onChange={handleSearch}/>
           {/*Bouton de recherche*/}
        <button className="bg-orange-400 text-white p-2 rounded-lg w-25 hover:bg-orange-300 hover:cursor-pointer">Rechercher</button>
         <HeaderOption srcImage="/assets/person.png" title="Vendre"/>
         <HeaderOption srcImage="/assets/help.png" title="Aide"/>
         <HeaderOption srcImage="/assets/cart.png" title="Panier"/>
        </div>
       <div className="flex items-center p-2 gap-2 ">
  <div className="h-105  w-60  bg-white flex  items-center rounded-2xl ml-5 p-2 box-sahdow-lg">
{/*Affichage des categories*/}
<AfficheCategorie></AfficheCategorie>
  </div>
  <div>
    <Image src="/assets/home.gif" alt="Icone star " width={750} height={110} className=""></Image>
  </div>
  <div className="flex flex-col  items-between">
  <div className="bg-white  h-50  rounded-2xl box-shadow-lg p-2 m-2">
  <HeaderOption srcImage="/assets/help-centerv4.png" title="Centre d'assistance" sousTitre="Guide du service client"/>
  <HeaderOption srcImage="/assets/call-1-1.png" title="Commander au " sousTitre="33 850 30 20"/>
  <HeaderOption srcImage="/assets/icone-seller-1.png" title="Vender sur Jumia " sousTitre="Ouvrez votre shop ici"/>
  </div>
  <div className="border-2 border-white h-50  rounded-2xl box-shadow-lg m-2">
  <Image src={"/assets/SN_W08_RMD_BD_SMART_TECH_218x184.gif"} alt="Icone star " width={210} height={0} className="m-2 object-fill"></Image>
  </div>
  </div>
       </div>
       {/*Produit en vedette*/}
       <CadreEnvedette/>
    </div>
    </div>
  );
}   