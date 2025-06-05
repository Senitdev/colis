

interface InputProps {
  placeholder: string;      
}
export default function Input({ placeholder}: InputProps) {
  return (
    <input
      className="border border-gray-300 p-2 rounded-lg w-full"
      placeholder={placeholder}
      name="produit"
    />
  );
}