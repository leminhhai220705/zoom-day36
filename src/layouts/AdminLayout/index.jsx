import { Outlet, useNavigate } from "react-router";
import AdminHeader from "./AdminLayoutCpn/AdminHeader";
import AdminSidebar from "./AdminLayoutCpn/AdminSidebar";
import AdminFooter from "./AdminLayoutCpn/AdminFooter";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { library } from "@fortawesome/fontawesome-svg-core";
/* import all the icons in Free Solid, Free Regular, and Brands styles */
import { fas } from "@fortawesome/free-solid-svg-icons";
import { far } from "@fortawesome/free-regular-svg-icons";
import { fab } from "@fortawesome/free-brands-svg-icons";

library.add(fas, far, fab);

const AdminLayout = () => {
  const navigate = useNavigate();
  return (
    <div>
      <button
        className="fixed top-6 right-14 block min-w-[50px] min-h-[50px] bg-[#ccc] rounded-[50%] text-[18px] cursor-pointer"
        onClick={() => {
          navigate("/");
        }}
      >
        <FontAwesomeIcon icon="fa-solid fa-house" />
      </button>
      <header className="py-5">
        <AdminHeader />
      </header>
      <div className="py-5 flex min-h-[500px]">
        <aside className="basis-[100px]">
          <AdminSidebar />
        </aside>
        <main className="flex-1 px-5">
          <Outlet />
        </main>
      </div>
      <footer className="py-5">
        <AdminFooter />
      </footer>
    </div>
  );
};

export default AdminLayout;
