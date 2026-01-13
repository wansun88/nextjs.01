import Image from "next/image";
import Link from "next/link";
import { getLastPost } from "@/lib/api";
import PostsList from "@/components/PostsList";



export default async function Home() {
  const posts = await getLastPost();
  return (

    <>
      <div className="main-heading">
        <h1>Selamat Datang di next JS</h1>
        <p className="subtitle">Lorem ipsum dolor sit amet consectetur adipisicing elit. Nobis soluta dolore error voluptate illum repudiandae modi deserunt vero consequatur quod, odit itaque omnis quos, adipisci accusantium libero dolorum. Commodi, illo!</p>
      </div>

      <PostsList posts={posts}/>
    </>

  );
}
