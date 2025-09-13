import { NavLink } from "react-router";

const AuthSidebar = () => {
  return (
    <aside className="h-full w-[70px]">
      <ul className="h-[100%] flex flex-col">
        <li className="flex-1 flex">
          <NavLink
            to="/login"
            className={({ isActive }) =>
              `${
                isActive ? "bg-[#333] text-white" : "bg-white text-black"
              } flex items-center justify-center  w-[80px] max-w-full `
            }
          >
            Login
          </NavLink>
        </li>
        <li className="flex-1 flex">
          <NavLink
            to="/register"
            className={({ isActive }) =>
              `${
                isActive ? "bg-[#333] text-white" : "bg-white text-black"
              } flex items-center justify-center  w-[80px] max-w-full `
            }
          >
            Register
          </NavLink>
        </li>
      </ul>
    </aside>
  );
};

export default AuthSidebar;
