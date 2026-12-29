import { Icons } from "./icons/icon"
import { Button } from "./ui/button"

type ErrorStateProps = {
  message?: string
  onRetry?: () => void
}

export const FetchError = ({
  message = "Something went wrong. Please try again.",
  onRetry,
}: ErrorStateProps) => {
  return (
    <div className="flex min-h-64 flex-col items-center justify-center rounded-2xl border border-dashed border-gray-300 px-6 py-10 text-center dark:border-gray-700">
      <div className="mb-4 rounded-full bg-red-100 p-4 text-red-500 dark:bg-red-950">
        <Icons.alert className="size-7" />
      </div>

      <h3 className="text-lg font-bold text-gray-900 dark:text-white">
        Failed to load recipes
      </h3>

      <p className="mt-2 max-w-sm text-sm text-gray-500 dark:text-gray-400">
        {message}
      </p>

      {onRetry && (
        <Button
          onClick={onRetry}
          className="mt-5 rounded-xl px-5 py-2.5 text-sm font-semibold"
          variant="destructive"
        >
          Try again
        </Button>
      )}
    </div>
  )
}
