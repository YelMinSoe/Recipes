import { useInfiniteQuery } from "@tanstack/react-query"
import { useInView } from "react-intersection-observer"
import { z } from "zod"
import { useForm } from "react-hook-form"
// Local imports
import { recipeInfiniteQuery } from "@/api/query"
import PostCard from "@/components/recipes/postCard"
import PostCardSkeletonList from "@/components/skeleton/PostCardSkeleton"
import { FetchError } from "@/components/FetchError"
import { useEffect } from "react"
import { Icons } from "@/components/icons/icon"
import { Field } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { zodResolver } from "@hookform/resolvers/zod"
import { useSearchParams } from "react-router"
import EmptySearch from "@/components/recipes/EmptySearch"

// zod
const searchQuerySchema = z.object({
  searchQuery: z.string().trim().max(100, "Search query is too long."),
})

// type
type SearchQueryType = z.infer<typeof searchQuerySchema>

const Recipes = () => {
  // infinite scroll
  const { ref, inView } = useInView({ rootMargin: "300px" })
  // searching
  const [searchParams, setSearchParams] = useSearchParams()
  const searchQuery = searchParams.get("search") ?? ""
  // react hook form
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SearchQueryType>({
    resolver: zodResolver(searchQuerySchema),
    defaultValues: {
      searchQuery,
    },
  })
  const {
    data,
    status,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
    error,
    refetch,
  } = useInfiniteQuery(recipeInfiniteQuery({ limit: 6, searchQuery }))

  useEffect(() => {
    if (inView && hasNextPage && !isFetchingNextPage) {
      fetchNextPage()
    }
  }, [inView, hasNextPage, isFetchingNextPage, fetchNextPage])

  // recipes
  const recipes = data?.pages.flatMap((page) => page.recipes) ?? []

  // On submit for searching
  const onSubmit = (values: SearchQueryType) => {
    const query = values.searchQuery
    setSearchParams(query ? { search: query } : {}, { replace: true })
  }

  return status === "pending" ? (
    <PostCardSkeletonList />
  ) : status === "error" ? (
    <FetchError message={error.message} onRetry={() => refetch()} />
  ) : (
    <div className="mt-8">
      <form onSubmit={handleSubmit(onSubmit)} className="">
        <Field orientation="horizontal" className="sticky mx-auto w-90">
          <Input
            {...register("searchQuery")}
            type="search"
            placeholder="Search..."
            autoComplete="off"
            className="border-orange-400"
          />
          <Button type="submit" className="cursor-pointer">
            Search
          </Button>
        </Field>
        {errors.searchQuery && (
          <p className="mx-auto w-85 pt-2 text-xs font-bold text-red-500">
            {errors.searchQuery.message}
          </p>
        )}
      </form>
      {recipes.length > 0 ? (
        <>
          <div className="mt-16 grid grid-cols-1 gap-5 px-8 sm:grid-cols-2 lg:grid-cols-3 lg:pr-24 lg:pl-28">
            {recipes.map((recipe, i) => (
              <PostCard recipe={recipe} key={i} />
            ))}
          </div>
          {/* Intersection Observer target */}
          <div ref={ref} className="h-10" />

          {isFetchingNextPage && (
            <div className="flex items-center justify-center gap-2">
              <Icons.loading className="animate-spin" />
              <p className="py-5 text-center text-foreground/60">
                Loading more recipes...
              </p>
            </div>
          )}

          {!hasNextPage && (
            <p className="py-5 text-center text-foreground/70">
              No more to load
            </p>
          )}
        </>
      ) : (
        <EmptySearch />
      )}
    </div>
  )
}

export default Recipes
