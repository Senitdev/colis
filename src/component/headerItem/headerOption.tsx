import Image from "next/image";

interface HeaderOptionProps {
    title: string;
    srcImage: string;
    sousTitre?: string;
}   
export default function HeaderOption({title,srcImage,sousTitre="" }: HeaderOptionProps) {
    return (
        <div  className="flex hover:cursor-pointer text-sm/5 hover:text-orange-400  font-Tahoma font-sans gap-2">
            <p className="hidden sm:inline-flex"><Image src={srcImage} alt="icone de loption" width={25} height={25} className="m-5"></Image><span className="mt-5">{title}<br></br><span className="text-sm">{sousTitre}</span></span></p>
        </div>
    );
}