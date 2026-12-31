import { Icons } from "../icons/icon"
import { Button } from "../ui/button"

const AddToLike = () => {
  return (
    <Button
      type="button"
      variant="outline"
      className="h-10 gap-2 rounded-full border-orange-200 bg-orange-50 px-4 text-orange-600 transition-all hover:border-orange-300 hover:bg-orange-100 active:scale-95 dark:border-gray-700 dark:bg-gray-800 dark:text-orange-400 dark:hover:border-orange-500/40 dark:hover:bg-gray-700"
    >
      <Icons.heart className="size-4.5" />
      <span>128</span>
    </Button>
  )
}

export default AddToLike
