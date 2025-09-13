import { NavLink } from "react-router";

const AdminNav = () => {
  const components = [
    {
      path: "/admin",
      element: "Dashboard",
    },

    {
      path: "/admin/users",
      element: "Users Management",
    },

    {
      path: "/admin/settings",
      element: "Settings",
    },
  ];
  return (
    <ul className="h-full flex flex-col">
      {components.map((cpn, index) => (
        <li key={index} className="flex-1">
          <NavLink
            className={({ isActive }) =>
              `${isActive ? "bg-amber-200" : ""} text-[13px] block h-full text-center flex items-center justify-center`
            }
            to={cpn.path}
          >
            {cpn.element}
          </NavLink>
        </li>
      ))}
    </ul>
  );
};

export default AdminNav;
