// Local imports
import AppLogo from "@/assets/images/app-logo.png"
import { Link, NavLink } from "react-router"

// Menu link itmes
const navItems = [
  { name: "Home", path: "/" },
  { name: "Explore", path: "/recipes" },
  { name: "About", path: "/about" },
  { name: "Ranking", path: "/ranking" },
]
const MainNav = () => {
  return (
    <div className="hidden flex-1 items-center justify-between md:flex">
      {/* Logo and web app name */}
      <Link
        to="/"
        className="ml-4 flex items-center gap-1 md:mr-8 lg:ml-24"
        onClick={() => {
          window.scrollTo({
            top: 0,
            behavior: "smooth",
          })
        }}
      >
        <img src={AppLogo} alt="App logo" className="size-11" />
        <h3 className="text-[27px] font-bold text-orange-500">Recipes</h3>
      </Link>
      {/* Menu links */}
      <div className="container place-items-center md:ml-8">
        <ul className="flex items-center gap-8 md:mr-16">
          {navItems.map((item) => (
            <li
              key={item.path}
              onClick={() => {
                window.scrollTo({
                  top: 0,
                  behavior: "smooth",
                })
              }}
            >
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `text-md relative py-2 font-semibold transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-orange-500 after:transition-all after:duration-300 hover:text-orange-500 ${
                    isActive
                      ? "text-orange-500 after:w-full"
                      : "text-gray-600 after:w-0 hover:after:w-full"
                  }`
                }
              >
                {item.name}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
      {/* User controls */}
    </div>
  )
}

export default MainNav
