import { NavLink } from "react-router";

const DefaultNav = () => {
  const components = [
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
  return (
    <nav>
      <ul className="flex justify-between navlink-container">
        {components.map((cpn, index) => (
          <li key={index} className="flex-1  ">
            <NavLink
              className={({ isActive }) =>
                `${isActive ? "text-white bg-gray-700" : "bg-[#cacaca]"} block py-2 text-center`
              }
              to={`${cpn.path}`}
            >
              {cpn.element}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default DefaultNav;
