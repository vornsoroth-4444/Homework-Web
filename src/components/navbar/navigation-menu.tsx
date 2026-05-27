"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

type NavigationMenuType = {
  path: string;
  menu: string;
};
// menu object array
const menuObject: NavigationMenuType[] = [
  {
    path: "/",
    menu: "Home",
  },
  {
    path: "/about",
    menu: "About",
  },
  {
    path: "/about/team",
    menu: "About Team",
  },
  {
    path: "/contact",
    menu: "Contact",
  },
  {
    path: "/product",
    menu: "Product",
  },
];
export default function NavigationMenu() {
  const pathname = usePathname();
  return (
    <>
      <nav className="bg-gray-800 text-white p-4 flex space-x-4 text-lg">
        {menuObject.map((menu) => (
          <Link
            key={menu.path}
            href={menu.path}
            className={`${pathname === menu.path ? "text-gray-400" : "text-white hover:text-gray-600 "}`}
          >
            {menu.menu}
          </Link>
        ))}
      </nav>
    </>
  );
}
