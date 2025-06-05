interface postPros{
    id:number;
    title:string;
    autho:string;
}
export default async function Blog(){
    const  data=await fetch('https://api.vercel.app/blog');
    const posts= await data.json();
    return(
        <ul className="flex flex-col gap-2 m-2">
            {
            posts.map((post:postPros)=>(
           <li key={post.id}>{post.title} { post.autho}</li>
            ))
            }
        </ul>
    )
}