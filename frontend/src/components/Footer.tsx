import { Link } from "react-router"

// Local imports
import AppLogo from "@/assets/images/app-logo.png"
import { Separator } from "./ui/separator"

const Footer = () => {
  return (
    <footer className="bg-[#fffaf5] transition-colors duration-300 dark:border-gray-800 dark:bg-gray-950">
      <div className="mx-auto max-w-7xl px-6 pt-14 pb-8 md:ml-20 lg:px-10">
        {/* Main Footer */}
        <div className="grid gap-8 sm:grid-cols-2 md:gap-60 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-2xl font-extrabold tracking-tight text-gray-900 dark:text-white"
              onClick={() => {
                window.scrollTo({
                  top: 0,
                  behavior: "smooth",
                })
              }}
            >
              <span className="flex size-10 items-center justify-center rounded-xl text-white">
                <img src={AppLogo} alt="App logo" className="size-11" />
              </span>
              Recipes
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-gray-500 dark:text-gray-400">
              Discover delicious recipes, explore new flavors, and share your
              favorite creations with food lovers around the world.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h3 className="text-sm font-bold tracking-wider text-gray-900 uppercase dark:text-white">
              Explore
            </h3>

            <ul className="mt-5 space-y-3">
              <li>
                <Link
                  to="/"
                  className="text-sm text-gray-500 transition-colors hover:text-orange-500 dark:text-gray-400 dark:hover:text-orange-400"
                  onClick={() => {
                    window.scrollTo({
                      top: 0,
                      behavior: "smooth",
                    })
                  }}
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/recipes"
                  className="text-sm text-gray-500 transition-colors hover:text-orange-500 dark:text-gray-400 dark:hover:text-orange-400"
                  onClick={() => {
                    window.scrollTo({
                      top: 0,
                      behavior: "smooth",
                    })
                  }}
                >
                  Discover Recipes
                </Link>
              </li>
              <li>
                <Link
                  to="/ranking"
                  className="text-sm text-gray-500 transition-colors hover:text-orange-500 dark:text-gray-400 dark:hover:text-orange-400"
                >
                  Top Recipes
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-sm text-gray-500 transition-colors hover:text-orange-500 dark:text-gray-400 dark:hover:text-orange-400"
                >
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Community */}
          <div>
            <h3 className="text-sm font-bold tracking-wider text-gray-900 uppercase dark:text-white">
              Community
            </h3>

            <ul className="mt-5 space-y-3">
              <li>
                <Link
                  to="/recipes/create"
                  className="text-sm text-gray-500 transition-colors hover:text-orange-500 dark:text-gray-400 dark:hover:text-orange-400"
                >
                  Share a Recipe
                </Link>
              </li>
              <li>
                <Link
                  to="/recipes"
                  className="text-sm text-gray-500 transition-colors hover:text-orange-500 dark:text-gray-400 dark:hover:text-orange-400"
                >
                  Explore Community
                </Link>
              </li>
              <li>
                <Link
                  to="/ranking"
                  className="text-sm text-gray-500 transition-colors hover:text-orange-500 dark:text-gray-400 dark:hover:text-orange-400"
                >
                  Popular Recipes
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="mt-4" />
        {/* Bottom Footer */}
        <div className="mt-7 flex items-center justify-center gap-4 border-orange-100 pt-7 text-center sm:flex-row sm:text-left dark:border-gray-800">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            © {new Date().getFullYear()} Recipes. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
