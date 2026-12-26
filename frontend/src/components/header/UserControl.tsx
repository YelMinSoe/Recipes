import { ModeToggle } from "../mode-toggle"
import { Button } from "../ui/button"
import { Icons } from "../icons/icon"

const UserControl = () => {
  return (
    <div className="flex gap-4 md:mr-8 lg:mr-14 lg:ml-4">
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
  )
}

export default UserControl
