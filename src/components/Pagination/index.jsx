import { useEffect, useState } from "react";

const Pagination = (props) => {
  const { setSearchParams, searchParams } = props;
  const [postsLength, setPostsLength] = useState(null);
  const [pageActive, setPageActive] = useState(+searchParams.get("_page") || 1);
  useEffect(() => {
    const getData = async () => {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
          method: "GET",
        });

        const result = await res.json();
        setPostsLength(result.length / 20);
      } catch (error) {
        console.log(error);
      }
    };

    getData();
  }, []);

  const handleClick = (page) => {
    setSearchParams({
      _page: page,
    });

    setPageActive(page);
  };

  return postsLength ? (
    <ul className="mt-6 flex gap-3.5 justify-center">
      <li
        className="px-2.5 py-1 cursor-pointer shadow-lg bg-white"
        onClick={() => {
          handleClick(1);
        }}
      >
        First
      </li>
      <li
        className="px-2.5 py-1 cursor-pointer shadow-lg bg-white"
        onClick={() => {
          handleClick(pageActive <= 1 ? 1 : pageActive - 1);
        }}
      >
        Prev
      </li>
      {Array(postsLength)
        .fill()
        .map((_, index) => {
          const page = index + 1;
          return (
            <li
              key={index + 1}
              className={`px-2.5 py-1 cursor-pointer shadow-lg bg-white ${page === pageActive ? "pagi-active" : ""}`}
              onClick={() => {
                handleClick(page);
              }}
            >
              {index + 1}
            </li>
          );
        })}

      <li
        className="px-2.5 py-1 cursor-pointer shadow-lg bg-white"
        onClick={() => {
          handleClick(pageActive >= postsLength ? postsLength : pageActive + 1);
        }}
      >
        Next
      </li>
      <li
        className="px-2.5 py-1 cursor-pointer shadow-lg bg-white"
        onClick={() => {
          handleClick(postsLength);
        }}
      >
        Last
      </li>
    </ul>
  ) : (
    <div>Loading</div>
  );
};

export default Pagination;
