import { useCallback, useEffect, useState } from "react";
import Pagination from "../../components/Pagination";
import { useNavigate, useSearchParams } from "react-router";

const Posts = () => {
  const [posts, setPosts] = useState(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const getData = useCallback(async () => {
    const pageNum = +searchParams.get("_page") || 1;
    const limit = 20;
    try {
      const res = await fetch(`https://jsonplaceholder.typicode.com/posts?_page=${pageNum}&_limit=${limit}`, {
        method: "GET",
      });

      const result = await res.json();
      setPosts(result);
    } catch (error) {
      console.log(error);
    }
  }, [searchParams]);

  useEffect(() => {
    getData();
  }, [getData]);

  return posts ? (
    <>
      <div className="grid grid-cols-4 auto-rows-[minmax(300px, 1fr)] gap-2.5">
        {posts.map((post) => (
          <div key={post.id} className="bg-white shadow-2xl p-4 flex flex-col">
            <span className="py-2">{post.id}</span>
            <h2 className="basis-16 text-[20px]">{post.title}</h2>
            <p className="mt-auto py-3">{post.body.split(" ").slice(0, 4).join(" ")}...</p>
            <a
              className="hover:underline max-w-fit"
              onClick={(e) => {
                e.preventDefault();
                navigate(`/posts/${post.id}`);
              }}
              href=""
            >
              See more here
            </a>
          </div>
        ))}
      </div>

      <Pagination setSearchParams={setSearchParams} searchParams={searchParams} />
    </>
  ) : (
    <div>Loading</div>
  );
};

export default Posts;
