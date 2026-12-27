// Local imports
import { ModeToggle } from "../mode-toggle"
import { Button } from "../ui/button"
import { Icons } from "../icons/icon"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "../ui/badge"

// type
type SignOutType = {
  onSignOut: () => void
}
const UserControl = ({ onSignOut }: SignOutType) => {
  // noti count
  const notificationCount = 2
  return (
    <div className="flex gap-4 md:mr-8 lg:mr-20 lg:ml-4">
      <ModeToggle />
      {/* Noti */}
      <div className="relative">
        <Button
          variant="outline"
          size="icon-lg"
          aria-label="Notifications"
          className="cursor-pointer transition-all duration-200 hover:border-orange-500 hover:bg-orange-50 hover:text-orange-500 hover:shadow-sm"
        >
          <Icons.noti className="size-5.5" />
        </Button>
        <Badge className="absolute -top-2 -right-2 size-5 rounded-full bg-red-500 text-[14px] font-bold text-white dark:bg-transparent dark:text-red-500">
          {notificationCount > 9 ? "9+" : notificationCount}
        </Badge>
      </div>
      {/* Profile */}
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              variant="outline"
              size="icon-lg"
              aria-label="Profile"
              className="cursor-pointer transition-all duration-200 hover:border-orange-500 hover:bg-orange-50 hover:text-orange-500 hover:shadow-sm"
            >
              <Icons.profile className="size-5.5" />
            </Button>
          }
        />
        <DropdownMenuContent>
          <DropdownMenuItem className="cursor-pointer hover:shadow-sm">
            <Icons.user />
            Profile
          </DropdownMenuItem>

          <DropdownMenuSeparator className="mt-2 bg-gray-200 dark:bg-gray-600" />
          <DropdownMenuItem
            variant="destructive"
            className="cursor-pointer hover:shadow-sm"
            onClick={onSignOut}
          >
            <Icons.logout />
            Log out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}

export default UserControl
