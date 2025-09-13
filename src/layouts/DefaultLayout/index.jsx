import { Link, Outlet } from "react-router";
import Header from "../LayoutsCpn/Header";
import Footer from "./DefaultLayoutCpn/Footer";
import MainNav from "../../nav/MainNav";

const DefaultLayout = () => {
  return (
    <div className="p-4">
      <header className="min-h-24 flex flex-col justify-between mx-[-16px]">
        <div className="ml-auto min-h-12 flex gap-9">
          <Link className="px-3 leading-[48px] block" to="/login">
            Login / Register
          </Link>

          <Link className="px-3 leading-[48px] block" to="/admin">
            Admin Dashboard
          </Link>
        </div>
        <Header />
      </header>
      <main className="min-h-[600px] py-5">
        <Outlet />
      </main>
      <footer>
        <Footer />
      </footer>
    </div>
  );
};

export default DefaultLayout;
