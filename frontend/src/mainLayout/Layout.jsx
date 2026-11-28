import Header from "@/common/Header";
import LeftSideBar from "@/common/LeftSideBar";
import Home from "@/components/Home";

const Layout = () => {
  return (
    <div className="min-h-screen bg-white">
      <div className="w-full max-w-[512px] mx-auto p-5 lg:p-0">
        <Header />
        <Home />
      </div>
      <LeftSideBar />
    </div>
  );
};

export default Layout;
