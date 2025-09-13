import { Outlet } from "react-router";
import Header from "../LayoutsCpn/Header";
import AuthSidebar from "./AuthLayoutCpn/AuthSidebar";

const AuthLayout = () => {
  console.log("...");

  return (
    <div>
      <header>
        <Header />
      </header>
      <div className="flex h-[700px] min-h-[740px]">
        <AuthSidebar />
        <main className="flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AuthLayout;
