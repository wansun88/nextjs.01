import { Post } from "./post";

export async function getLastPost():Promise<Post[]> {
  const rest = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=5",
    {
       cache: "force-cache",
    }
  );
  // console.log(await rest.json());
  const posts = await rest.json();
  return posts;
}

export async function getDetailPost(id:number):Promise<Post> {
  const rest = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`,
    {
       cache: "force-cache",
    }
  );
  // console.log(await rest.json());
  const posts = await rest.json();
  return posts;
}

export async function getAllPost():Promise<Post[]> {
  const rest = await fetch("https://jsonplaceholder.typicode.com/posts",
    {
       cache: "force-cache",
    }
  );
  // console.log(await rest.json());
  const posts = await rest.json();
  return posts;
}