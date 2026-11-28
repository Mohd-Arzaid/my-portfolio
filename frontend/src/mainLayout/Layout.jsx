import Header from "@/common/Header";
import LeftSideBar from "@/common/LeftSideBar";
import { Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <div className="min-h-screen bg-white">
      <div className="w-full max-w-[512px] mx-auto p-5 lg:p-0 pb-28">
        <Header />
        <Outlet />
      </div>
      <LeftSideBar />
    </div>
  );
};

export default Layout;
