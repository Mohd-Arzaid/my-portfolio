import Header from "@/common/Header";
import LeftSideBar from "@/common/LeftSideBar";
import { Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <div className="min-h-screen bg-[#f9f9f9]">
      <div className="w-full max-w-xl mx-auto pb-28">
        <Header />
        <Outlet />
      </div>
      <LeftSideBar />
    </div>
  );
};

export default Layout;
