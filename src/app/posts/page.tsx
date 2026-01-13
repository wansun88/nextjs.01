import Image from "next/image";
import Link from "next/link";
import PostsList from "@/components/PostsList";
import { getAllPost } from "@/lib/api";



export default async function Page() {
  const posts = await getAllPost();
  return (

    <>
      <div className="main-heading">
        <h2>Daftar tulisan</h2>
        <p className="subtitle">Lorem ipsum dolor sit amet consectetur adipisicing elit. Nobis soluta dolore error voluptate illum repudiandae modi deserunt vero consequatur quod, odit itaque omnis quos, adipisci accusantium libero dolorum. Commodi, illo!</p>
      </div>

      <PostsList posts={posts}/>
    </>

  );
}
