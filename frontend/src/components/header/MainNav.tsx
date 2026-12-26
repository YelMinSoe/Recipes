// Local imports
import AppLogo from "@/assets/images/app-logo.png"
import { NavLink } from "react-router"
import { ModeToggle } from "../mode-toggle"
import { Button } from "../ui/button"
import { Icons } from "../icons/icon"

// Menu link itmes
const navItems = [
  { name: "Home", path: "/" },
  { name: "Explore", path: "/recipes" },
  { name: "About", path: "/about" },
  { name: "Ranking", path: "/ranking" },
]
const MainNav = () => {
  return (
    <div className="hidden w-full items-center justify-between md:flex">
      {/* Logo and web app name */}
      <div className="ml-4 flex items-center gap-1 lg:ml-16">
        <img src={AppLogo} alt="App logo" className="size-11" />
        <h3 className="text-[27px] font-bold text-orange-500">Recipes</h3>
      </div>
      {/* Menu links */}
      <div className="">
        <ul className="flex items-center gap-8">
          {navItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                end={item.path === "/"} // why end? eg. if "/recipes" , link is active . if "/recipes/uuid", link is inactive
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
      <div className="mr-4 flex items-center gap-4 lg:mr-16">
        <ModeToggle />
        {/* Noti */}
        <div className="">
          <Button
            variant="outline"
            size="icon-lg"
            aria-label="Notifications"
            className="cursor-pointer transition-all duration-200 hover:border-orange-500 hover:bg-orange-50 hover:text-orange-500 hover:shadow-sm"
          >
            <Icons.noti className="size-5.5" />
          </Button>
        </div>
        {/* Profile */}
        <div className="">
          <Button
            variant="outline"
            size="icon-lg"
            aria-label="Profile"
            className="cursor-pointer transition-all duration-200 hover:border-orange-500 hover:bg-orange-50 hover:text-orange-500 hover:shadow-sm"
          >
            <Icons.profile className="size-5.5" />
          </Button>
        </div>
      </div>
    </div>
  )
}

export default MainNav
