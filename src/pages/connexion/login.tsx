import { useState } from "react";
import Header from "@/component/Header";
interface formDataPropos{
username:string;
password:string;
}
export default function Login(){
    const handleClic=()=>{
      
    }

    const[formData,setFormData]=useState<formDataPropos>()
    return<>
    <Header/>
    <div className="flex  flex-col items-center mt-30  ">
         <span className="text-3xl font-bold">Se connecter</span>
    <form className="w-1/2 flex  flex-col ">
    <input
        type="text"
      className="border border-gray-300 p-2 rounded-lg w-full m-5"
      placeholder="Login"
      name="login"
      required
    />
     <input
     type="password"
      className="border border-gray-300 p-2 rounded-lg w-full m-5"
      placeholder="Password"
      name="password"
      required
    />
    <button type="submit"  className="bg-blue-600 text-white p-2 py-2 rounded hover:bg-blue-700 m-2 w-full ml-6 hover:cursor-pointer">Se loger</button>
        </form>
        </div>
         <footer className="bg-blue-500 text-center text-sm text-white py-4 mt-35">
        © {new Date().getFullYear()}Tracking Colis. Tous droits réservés.
      </footer>
        </>
}
Login.getLayout = (page: React.ReactElement) => page;