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
