// Local imports
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  // SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Button } from "../ui/button"
import { Icons } from "../icons/icon"
import { Link, NavLink } from "react-router"
import AppLogo from "@/assets/images/app-logo.png"
import { cn } from "cn"

// Menu link itmes
const navItems = [
  { name: "Home", path: "/" },
  { name: "Explore", path: "/recipes" },
  { name: "About", path: "/about" },
  { name: "Ranking", path: "/ranking" },
]

// type
type SignOutType = {
  onSignOut: () => void
}
const MobileNav = ({ onSignOut }: SignOutType) => {
  return (
    <div className="md:hidden">
      <Sheet>
        <SheetTrigger
          render={
            <Button
              variant="ghost"
              size="icon"
              aria-label="Open navigation menu"
              className="rounded-lg hover:bg-orange-50 hover:text-orange-500 dark:hover:bg-orange-500/10"
            />
          }
        >
          <Icons.menu className="size-6" />
        </SheetTrigger>

        <SheetContent
          side="left"
          className="flex w-[85vw] max-w-sm flex-col gap-0 p-0"
        >
          {/* Brand */}
          <SheetHeader className="border-b bg-orange-50/60 p-5 pr-14 dark:bg-orange-500/5">
            <SheetTitle>
              <Link to="/" onClick={close} className="flex items-center gap-2">
                <img src={AppLogo} alt="Recipes logo" className="size-10" />
                <span className="text-2xl font-bold text-orange-500">
                  Recipes
                </span>
              </Link>
            </SheetTitle>
            <SheetDescription className="text-left">
              Discover and share delicious recipes.
            </SheetDescription>
          </SheetHeader>

          {/* Links */}
          <nav className="flex-1 overflow-y-auto p-3">
            <ul className="flex flex-col gap-1">
              {navItems.map((item, i) => (
                <SheetClose key={i}>
                  <li>
                    <NavLink
                      to={item.path}
                      end={item.path === "/"}
                      className={({ isActive }) =>
                        cn(
                          "relative flex min-h-12 items-center gap-3 rounded-xl px-4 text-base font-medium transition-colors",
                          isActive
                            ? "bg-orange-50 text-orange-600 dark:bg-orange-500/10 dark:text-orange-400"
                            : "text-muted-foreground hover:bg-accent hover:text-foreground"
                        )
                      }
                    >
                      {({ isActive }) => (
                        <>
                          {isActive && (
                            <span className="absolute left-0 h-6 w-1 rounded-r-full bg-orange-500" />
                          )}
                          {item.name}
                        </>
                      )}
                    </NavLink>
                  </li>
                </SheetClose>
              ))}
            </ul>
          </nav>

          {/* Footer */}

          <div className="w-full p-4">
            <SheetClose
              render={
                <Button
                  variant="default"
                  className="w-full"
                  onClick={onSignOut}
                >
                  Sign out
                </Button>
              }

              className="border-t p-4 pb-[max(1rem,env(safe-area-inset-bottom))]"
            />
          </div>
        </SheetContent>
      </Sheet>
    </div>
  )
}

export default MobileNav
