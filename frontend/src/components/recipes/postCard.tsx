import { queryClient, recipeInfiniteQuery } from "@/api/query"
import { Icons } from "../icons/icon"
import type { RecipeProps } from "@/types"

const imgUrl = import.meta.env.VITE_IMAGE_URL

// type
type PostCardProps = {
  recipe: RecipeProps
}
const PostCard = ({ recipe }: PostCardProps) => {
  console.log(recipe.image.path)
  return (
    // <div className="">
    //   <div
    //     key={recipe.id}
    //     className="group overflow-hidden rounded-2xl border border-orange-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-orange-500/10 dark:border-gray-700 dark:bg-gray-900"
    //   >
    //     {/* Image */}
    //     <div className="relative flex h-44 items-center justify-center overflow-hidden bg-orange-50 p-2 sm:h-40 dark:bg-gray-800">
    //       <img
    //         src={imgUrl + recipe.image.path}
    //         alt={recipe.title}
    //         loading="lazy"
    //         decoding="async"
    //         className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
    //       />

    //       <span className="absolute top-3 right-3 rounded-full bg-red-200 px-3 py-1 text-xs font-bold text-gray-600 shadow-sm dark:text-black">
    //         {recipe.formattedUpdatedAt}
    //       </span>
    //     </div>

    //     <div className="p-4">
    //       {/* Title and actions */}
    //       <div className="flex items-start justify-between gap-2">
    //         <h2 className="line-clamp-2 min-w-0 border-l-4 border-orange-500 pl-2 text-base font-bold text-gray-900 sm:text-lg dark:text-white">
    //           {recipe.title}
    //         </h2>

    //         <div className="flex shrink-0 items-center gap-1.5">
    //           <button
    //             aria-label="Like recipe"
    //             className="rounded-full bg-orange-50 p-2 text-orange-500 transition hover:bg-orange-100 dark:bg-gray-800 dark:hover:bg-gray-700"
    //           >
    //             <Icons.heart className="size-4" />
    //           </button>

    //           <button
    //             aria-label="Save recipe"
    //             className="rounded-full bg-orange-50 p-2 text-orange-500 transition hover:bg-orange-100 dark:bg-gray-800 dark:hover:bg-gray-700"
    //           >
    //             <Icons.bookmark className="size-4" />
    //           </button>
    //         </div>
    //       </div>

    //       {/* Description */}
    //       <p className="mt-3 line-clamp-2 min-h-10 text-sm leading-5 text-gray-600 dark:text-gray-400">
    //         {recipe.content}
    //       </p>

    //       {/* Ingredients */}
    //       <div className="mt-4">
    //         <p className="mb-2 text-xs font-bold text-orange-600 dark:text-orange-400">
    //           Ingredients
    //         </p>

    //         <div className="flex flex-wrap gap-1.5">
    //           {recipe.ingredients.slice(0, 3).map((item: string) => (
    //             <span
    //               key={item}
    //               className="rounded-full bg-orange-500 px-2.5 py-1 text-xs font-medium text-white"
    //             >
    //               {item}
    //             </span>
    //           ))}

    //           {recipe.ingredients.length > 3 && (
    //             <span className="rounded-full bg-orange-100 px-2.5 py-1 text-xs font-semibold text-orange-700 dark:bg-orange-950 dark:text-orange-300">
    //               +{recipe.ingredients.length - 3}
    //             </span>
    //           )}
    //         </div>
    //       </div>
    //     </div>
    //   </div>
    // </div>
    <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-orange-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-orange-500/10 dark:border-gray-700 dark:bg-gray-900">
      {/* Image */}
      <div className="relative h-44 shrink-0 overflow-hidden bg-orange-50 dark:bg-gray-800">
        <img
          src={imgUrl + recipe.image.path}
          alt={recipe.title}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        <span className="absolute top-3 right-3 rounded-full bg-red-200 px-3 py-1 text-xs font-bold text-gray-600 shadow-sm dark:text-black">
          {recipe.formattedUpdatedAt}
        </span>
      </div>

      <div className="flex-1 p-4">
        {/* Title and actions */}
        <div className="flex items-start justify-between gap-2">
          <h2 className="line-clamp-2 min-h-12 min-w-0 border-l-4 border-orange-500 pl-2 text-base font-bold text-gray-900 sm:min-h-14 sm:text-lg dark:text-white">
            {recipe.title}
          </h2>

          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              aria-label="Like recipe"
              className="rounded-full bg-orange-50 p-2 text-orange-500 transition hover:bg-orange-100 dark:bg-gray-800 dark:hover:bg-gray-700"
            >
              <Icons.heart className="size-4" />
            </button>

            <button
              type="button"
              aria-label="Save recipe"
              className="rounded-full bg-orange-50 p-2 text-orange-500 transition hover:bg-orange-100 dark:bg-gray-800 dark:hover:bg-gray-700"
            >
              <Icons.bookmark className="size-4" />
            </button>
          </div>
        </div>

        {/* Description */}
        <p className="mt-3 line-clamp-2 min-h-10 text-sm leading-5 text-gray-600 dark:text-gray-400">
          {recipe.content}
        </p>

        {/* Ingredients */}
        <div className="mt-4">
          <p className="mb-2 text-xs font-bold text-orange-600 dark:text-orange-400">
            Ingredients
          </p>

          <div className="flex flex-wrap gap-1.5">
            {recipe.ingredients.slice(0, 3).map((item: string) => (
              <span
                key={item}
                className="rounded-full bg-orange-500 px-2.5 py-1 text-xs font-medium text-white"
              >
                {item}
              </span>
            ))}

            {recipe.ingredients.length > 3 && (
              <span className="rounded-full bg-orange-100 px-2.5 py-1 text-xs font-semibold text-orange-700 dark:bg-orange-950 dark:text-orange-300">
                +{recipe.ingredients.length - 3}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export const recipeLoader = () => {
  queryClient.infiniteQuery(recipeInfiniteQuery({ limit: 6 })).catch(() => {})
  return null
}

export default PostCard
