import { useNavigation } from "react-router"

export default function NavigateLoading() {
  const navigation = useNavigation()

  if (navigation.state === "idle") return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-[2px]">
      <div className="flex items-center gap-3 rounded-2xl border border-orange-100 bg-white px-6 py-4 shadow-xl dark:border-gray-700 dark:bg-gray-900">
        <div className="size-6 animate-spin rounded-full border-3 border-orange-200 border-t-orange-500" />

        <span className="font-medium text-gray-700 dark:text-gray-200">
          Loading recipe...
        </span>
      </div>
    </div>
  )
}
