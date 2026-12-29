import { useInfiniteQuery } from "@tanstack/react-query"

// Local imports
import { recipeInfiniteQuery } from "@/api/query"
import PostCard from "@/components/recipes/postCard"
import PostCardSkeletonList from "@/components/skeleton/PostCardSkeleton"
import { FetchError } from "@/components/FetchError"
import { useEffect, useRef } from "react"
import { Icons } from "@/components/icons/icon"

const Recipes = () => {
  const {
    data,
    status,
    hasNextPage,

    isFetchingNextPage,

    fetchNextPage,
    error,
    refetch,
  } = useInfiniteQuery(recipeInfiniteQuery({ limit: 6 }))

  const observerTarget = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const target = observerTarget.current

    if (!target || !hasNextPage || isFetchingNextPage) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          fetchNextPage()
        }
      },
      {
        rootMargin: "300px",
      }
    )

    observer.observe(target)

    return () => observer.disconnect()
  }, [hasNextPage, isFetchingNextPage, fetchNextPage])

  console.log(data)
  console.log(hasNextPage)
  // recipes
  const recipes = data?.pages.flatMap((page) => page.recipes) ?? []

  return status === "pending" ? (
    <PostCardSkeletonList />
  ) : status === "error" ? (
    <FetchError message={error.message} onRetry={() => refetch()} />
  ) : (
    <div className="">
      <div className="mt-16 grid grid-cols-1 gap-5 px-8 sm:grid-cols-2 lg:grid-cols-3 lg:pr-24 lg:pl-28">
        {recipes.map((recipe, i) => (
          <PostCard recipe={recipe} key={i} />
        ))}
      </div>
      {/* Intersection Observer target */}
      <div ref={observerTarget} className="h-10" />

      {isFetchingNextPage && (
        <div className="flex items-center justify-center gap-2">
          <Icons.loading className="animate-spin" />
          <p className="py-5 text-center text-foreground/60">
            Loading more recipes...
          </p>
        </div>
      )}

      {!hasNextPage && (
        <p className="py-5 text-center text-foreground/70">No more to load</p>
      )}
    </div>
  )
}

export default Recipes
