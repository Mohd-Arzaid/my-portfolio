import { Info, Terminal, UserRound } from "lucide-react";
import { NavLink, useLocation } from "react-router-dom";

const Navbar = () => {
  const { pathname } = useLocation();

  if (pathname.startsWith("/project")) {
    return null;
  }

  const navItems = [
    {
      icon: <Terminal size={22} />,
      title: "Projects",
      link: "/",
    },
    {
      icon: <Info size={22} />,
      title: "About",
      link: "/about",
    },
    {
      icon: <UserRound size={22} />,
      title: "Contact",
      link: "/contact",
    },
  ];

  return (
    <section
      className="fixed z-50 left-0 right-0 flex justify-center w-full"
      style={{ bottom: "max(1.5rem, env(safe-area-inset-bottom))" }}
    >
      <div className="border-neutral-900/10 flex gap-1 items-center w-[90%] max-w-[512px] justify-between p-1.5 bg-neutral-900/20 backdrop-blur-lg border-2 rounded-full">
        {navItems.map((item) => (
          <NavLink
            key={item.link}
            to={item.link}
            end={item.link === "/"}
            className={({ isActive }) =>
              isActive
                ? "bg-neutral-900 rounded-full text-white p-2"
                : "text-neutral-900 p-2"
            }
          >
            {item.icon}
          </NavLink>
        ))}
      </div>
    </section>
  );
};

export default Navbar;
