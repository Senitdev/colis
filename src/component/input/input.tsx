import { useState } from "react";

interface InputProps {
  placeholder: string;    
  handClic: ()=>{};    
}
export default function Input({ placeholder ,handClic}: InputProps) {
  return (
    <input
      className="border border-gray-300 p-2 rounded-lg w-full"
      placeholder={placeholder}
      name="produit"
      onChange={handClic}
    />
  );
}