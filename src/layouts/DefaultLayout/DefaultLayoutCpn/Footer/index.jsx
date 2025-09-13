import { Link, useLocation } from "react-router";

const Footer = () => {
  const location = useLocation();

  const getPaths = () => {
    const originPaths = [
      {
        path: "/",
        element: "Home",
      },
      {
        path: "/about",
        element: "About",
      },
      {
        path: "/contact",
        element: "Contact",
      },
      {
        path: "/privacy",
        element: "Privacy",
      },

      {
        path: "/posts",
        element: "Posts",
      },
    ];
    console.log(location.pathname);

    const paths = originPaths.filter((cpn) => {
      return cpn.path !== location.pathname;
    });

    return paths;
  };

  console.log("hi");

  return (
    <div className="bg-[#ccc] min-h-52">
      <ul className="flex gap-5 *:hover:underline">
        {getPaths().map((cpn, index) => (
          <li key={index}>
            <Link to={cpn.path}>{cpn.element}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Footer;
