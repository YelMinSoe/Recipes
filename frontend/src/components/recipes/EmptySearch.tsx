import { Search, ChefHat } from "lucide-react"

export default function EmptySearch() {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center px-5 py-16 text-center">
      <div className="mb-6 flex size-20 items-center justify-center rounded-3xl bg-orange-100 text-orange-500 dark:bg-orange-500/10 dark:text-orange-400">
        <Search className="size-9" strokeWidth={1.7} />
      </div>

      <h2 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl dark:text-white">
        No recipes found
      </h2>

      <p className="mt-3 max-w-md text-sm leading-7 text-gray-500 sm:text-base dark:text-gray-400">
        We couldn't find any recipes matching your search. Try different
        keywords or explore something new!
      </p>

      <div className="mt-8 flex items-center gap-2 text-xs font-medium text-orange-500 dark:text-orange-400">
        <ChefHat className="size-4" />
        Discover. Cook. Share.
      </div>
    </div>
  )
}
