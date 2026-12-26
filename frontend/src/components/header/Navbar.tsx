import MainNav from "./MainNav"
import MobileNav from "./MobileNav"
import UserControl from "./UserControl"

const Navbar = () => {
  return (
    <header className="flex h-15 w-full items-center justify-between border-b p-4 shadow-md">
      <MainNav />
      <MobileNav />
      <UserControl />
    </header>
  )
}

export default Navbar
