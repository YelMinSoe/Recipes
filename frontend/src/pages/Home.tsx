import { Link } from "react-router"
import { queryClient, recipeQuery } from "@/api/query"
import { useSuspenseQuery } from "@tanstack/react-query"
import AutoPlay from "embla-carousel-autoplay"

// Local imports

import { Icons } from "@/components/icons/icon"
import { Card, CardContent } from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel"
import type { RecipeProps } from "@/types"
import { HomeSkeleton } from "@/components/skeleton/HomeSkeleton"

const imgUrl = import.meta.env.VITE_IMAGE_URL
const Home = () => {
  const { data, isPending, isLoading } = useSuspenseQuery(
    recipeQuery("limit=10")
  )

  // image path
  const path = data.recipes.map((recipe: RecipeProps) => recipe.image.path)

  console.log(isPending)
  if (isLoading) {
    return <HomeSkeleton />
  }
  console.log(isPending)

  return (
    <main className="flex min-h-[calc(100vh-60px)] items-center overflow-hidden bg-[#fffaf5] transition-colors duration-300 dark:bg-gray-950">
      <section className="max-w-8xl mx-auto grid w-full items-center gap-12 px-6 py-16 md:ml-19 lg:grid-cols-2 lg:px-10">
        {/* Text Content */}
        <div className="animate-intro-text max-w-xl">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-4 py-2 text-sm font-semibold text-orange-600 dark:border-orange-900 dark:bg-orange-950/50 dark:text-orange-400">
            Welcome to Recipes
          </p>

          <h1 className="text-5xl leading-[1.15] font-extrabold tracking-tight text-gray-900 sm:text-6xl lg:text-7xl dark:text-gray-100">
            Discover.
            <br />
            Cook.
            <br />
            <span className="text-orange-500">Share.</span>
          </h1>

          <p className="mt-7 max-w-md text-base leading-8 text-gray-500 sm:text-lg dark:text-gray-400">
            Find inspiration for your next meal, explore delicious recipes, and
            share your favorite creations with food lovers around the world.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              to="/recipes"
              className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-6 py-3.5 font-bold text-white shadow-lg shadow-orange-200 transition hover:-translate-y-1 hover:bg-orange-600 dark:shadow-orange-950/40"
            >
              Explore Recipes
              <Icons.arrowRight size={19} />
            </Link>

            <Link
              to="/recipes/create"
              className="inline-flex items-center gap-2 rounded-xl border border-orange-200 bg-white px-6 py-3.5 font-bold text-orange-600 transition hover:-translate-y-1 hover:bg-orange-50 dark:border-orange-900 dark:bg-gray-900 dark:text-orange-400 dark:hover:bg-gray-800"
            >
              <Icons.chefHat size={19} />
              Share a Recipe
            </Link>
          </div>

          {/* Features */}
          <div className="mt-12 flex items-center gap-4 border-t border-orange-100 pt-7 md:gap-8 dark:border-gray-800">
            <div>
              <p className="text-md font-extrabold text-gray-900 md:text-2xl dark:text-gray-100">
                Explore
              </p>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                New flavors
              </p>
            </div>

            <div className="h-10 w-px bg-orange-200 dark:bg-gray-700" />

            <div>
              <p className="font-extrabold text-gray-900 md:text-2xl dark:text-gray-100">
                Create
              </p>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                Your own recipes
              </p>
            </div>

            <div className="h-10 w-px bg-orange-200 dark:bg-gray-700" />

            <div>
              <p className="font-extrabold text-gray-900 md:text-2xl dark:text-gray-100">
                Share
              </p>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                With everyone
              </p>
            </div>
          </div>
        </div>

        {/* Food Image */}
        <div className="animate-food-slide relative mx-auto w-full max-w-lg">
          {/* Background Glow */}
          <div className="absolute -top-8 -right-8 size-40 rounded-full bg-orange-200/60 blur-3xl dark:bg-orange-500/20" />
          <div className="absolute -bottom-8 -left-8 size-40 rounded-full bg-yellow-200/60 blur-3xl dark:bg-yellow-500/10" />

          {/* Main Image */}
          <div className="group relative rotate-2 overflow-hidden rounded-[2.5rem] border-8 border-white shadow-2xl shadow-orange-200/60 transition-all duration-500 hover:rotate-0 hover:shadow-orange-300/60 dark:border-gray-800 dark:shadow-black/40 dark:hover:shadow-orange-950/30">
            <Carousel
              className=""
              plugins={[
                AutoPlay({
                  delay: 2000,
                }),
              ]}
            >
              <CarouselContent>
                {path &&
                  path.map((p: string, index: number) => (
                    <CarouselItem key={index}>
                      <Card className="overflow-hidden border-0 shadow-none">
                        <CardContent className="p-0">
                          <img
                            src={imgUrl + p}
                            alt="Recipe image"
                            className="aspect-4/5 w-full object-cover"
                          />
                        </CardContent>
                      </Card>
                    </CarouselItem>
                  ))}
              </CarouselContent>
            </Carousel>

            {/* Image Overlay */}
            <div className="absolute inset-0 bg-linear-to-t from-black/20 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-20" />
          </div>
        </div>
      </section>
    </main>
  )
}

export const homeLoader = async () => {
  // const response = await api.get("/api/users/recipes")
  // if (response.status === 401) {
  //   return redirect("/signin")
  // }
  await queryClient.query(recipeQuery("limit=10"))
}

export default Home
