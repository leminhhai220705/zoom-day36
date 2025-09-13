import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";

const PostDetail = () => {
  const { postId } = useParams();
  const [postDetails, setPostDetails] = useState(null);
  const [postComments, setPostComments] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const getPostDetails = async () => {
      try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`, {
          method: "GET",
        });
        if (!response.ok || response.status < 200 || response.status > 299) {
          throw new Error(`Http code: ${(response.status, response.ok)}`);
        }
        const result = await response.json();

        setPostDetails(result);
      } catch (error) {
        console.log(error);
        navigate("/posts", {
          replace: true,
        });
      }
    };
    getPostDetails();
  }, [navigate, postId]);

  useEffect(() => {
    const getPostComments = async () => {
      try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${postId}/comments`, {
          method: "GET",
        });
        if (!response.ok || response.status < 200 || response.status > 299) {
          throw new Error(`Http code: ${(response.status, response.ok)}`);
        }
        const result = await response.json();

        setPostComments(result);
      } catch (error) {
        console.log(error);
        navigate("/posts", {
          replace: true,
        });
      }
    };
    getPostComments();
  }, [navigate, postId]);

  return !postDetails || !postComments ? (
    <div>Loading</div>
  ) : (
    <div>
      <section>
        <h2>Post Detail: </h2>
        <div className="py-3">
          <span>ID: {postDetails.id}</span>
          <h3 className="">{postDetails.title}</h3>
          <p>{postDetails.body}</p>
        </div>
      </section>

      <section className="mt-10">
        <h2>Comments: </h2>
        <div className="py-4">
          <ul className="flex flex-col gap-7">
            {postComments.map((cmt) => (
              <li className="shadow-2xl shadow-gray-500 bg-white, text-black p-3" key={cmt.id}>
                <div className="flex gap-2.5 items-center text-gray-500">
                  <span className="text-lg">{cmt.name}</span>
                  <span className="text-sm">{cmt.email}</span>
                </div>
                <p className="py-3">{cmt.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
};

export default PostDetail;
