import { useState } from "react";
import Header from "@/component/Header";
interface formDataPropos{
username:string;
password:string;
}
export default function RegisterPage(){
    const handleClic=()=>{

    }

    const[formData,setFormData]=useState<formDataPropos>()
    return<>
    <Header/>
    <div className="flex  flex-col items-center mt-30  ">
         <span className="text-3xl font-bold">Creation compte</span>
    <form className="w-1/2 flex  flex-col ">
    <input
        type="text"
      className="border border-gray-300 p-2 rounded-lg w-full m-2"
      placeholder="First Name"
      name="nom"
      required
    />
    <input
    type="text"
      className="border border-gray-300 p-2 rounded-lg w-full m-2 h-15"
      placeholder="Adress"
      name="adress"
      required
    />
    <input
        type="text"
      className="border border-gray-300 p-2 rounded-lg w-full m-2"
      placeholder="Email"
      name="email"
      required
    />
    <input
        type="text"
      className="border border-gray-300 p-2 rounded-lg w-full m-2"
      placeholder="Login"
      name="login"
      required
    />

     <input
     type="password"
      className="border border-gray-300 p-2 rounded-lg w-full m-2"
      placeholder="Password"
      name="password"
      required
    />
    <input
     type="password"
      className="border border-gray-300 p-2 rounded-lg w-full m-2"
      placeholder="Confirme password"
      name="ConfirmPassword"
    required
    />
    <button type="submit"  className="bg-blue-600 text-white p-2 py-2 rounded hover:bg-blue-700 m-2 w-full ml-3 hover:cursor-pointer">Register</button>
        </form>
        </div>
         <footer className="bg-blue-600 text-center text-sm text-white py-4">
        © {new Date().getFullYear()}Tracking Colis. Tous droits réservés.
      </footer>
        </>
}
RegisterPage.getLayout = (page: React.ReactElement) => page;