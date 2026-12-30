import type { RecipeDetailProps } from "@/types"
import { Icons } from "../icons/icon"
import { Badge } from "../ui/badge"
import { Button } from "../ui/button"
import { Separator } from "../ui/separator"
import { useState } from "react"
import { useNavigate } from "react-router"

// type
type RecipeDetailCardProps = {
  recipe: RecipeDetailProps
}

const imgUrl = import.meta.env.VITE_IMAGE_URL

const PostDetailCard = ({ recipe }: RecipeDetailCardProps) => {
  const navigate = useNavigate()
  // Ingredients
  const [checkedIngredients, setCheckedIngredients] = useState<string[]>([])
  const toggleIngredient = (ingredient: string) => {
    setCheckedIngredients((prev) =>
      prev.includes(ingredient)
        ? prev.filter((item) => item !== ingredient)
        : [...prev, ingredient]
    )
  }
  return (
    <main className="min-h-screen bg-orange-50/40 py-8 text-gray-900 sm:py-12 dark:bg-gray-950 dark:text-gray-100">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Back button */}
        <Button
          variant="ghost"
          className="mb-6 gap-2 rounded-full text-gray-600 hover:text-orange-600 dark:text-gray-300"
          onClick={() => navigate(-1)}
        >
          <Icons.arrowLeft size={18} />
          Back to recipes
        </Button>

        {/* Header */}
        <section className="mb-8">
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <Badge className="border-0 bg-orange-100 px-3 py-1 text-orange-700 hover:bg-orange-100 dark:bg-orange-500/15 dark:text-orange-400">
              Recipe
            </Badge>

            <span className="text-sm text-gray-500 dark:text-gray-400">
              Updated {recipe.updatedAt ?? "recently"}
            </span>
          </div>

          <h1 className="max-w-4xl text-3xl leading-tight font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            {recipe.title}
          </h1>

          <p className="mt-4 max-w-3xl text-base leading-7 text-gray-600 sm:text-lg sm:leading-8 dark:text-gray-400">
            {recipe.content}
          </p>

          {/* Actions */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Button
              type="button"
              variant="outline"
              className="h-10 gap-2 rounded-full border-orange-200 bg-orange-50 px-4 text-orange-600 transition-all hover:border-orange-300 hover:bg-orange-100 active:scale-95 dark:border-gray-700 dark:bg-gray-800 dark:text-orange-400 dark:hover:border-orange-500/40 dark:hover:bg-gray-700"
            >
              <Icons.heart className="size-4.5" />
              <span>128</span>
            </Button>

            <Button
              type="button"
              variant="outline"
              className="h-10 gap-2 rounded-full border-orange-200 bg-orange-50 px-4 text-orange-600 transition-all hover:border-orange-300 hover:bg-orange-100 active:scale-95 dark:border-gray-700 dark:bg-gray-800 dark:text-orange-400 dark:hover:border-orange-500/40 dark:hover:bg-gray-700"
            >
              <Icons.bookmark className="size-4.5" />
              <span>Save recipe</span>
            </Button>
          </div>
        </section>

        {/* Main image */}
        <div className="mb-10 overflow-hidden rounded-3xl border border-orange-100 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <div className="aspect-video w-full bg-orange-100 dark:bg-gray-800">
            <img
              src={imgUrl + recipe.image.path}
              alt={recipe.title}
              className="h-full w-full object-cover"
              loading="eager"
            />
          </div>
        </div>

        {/* Ingredients and instructions */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[340px_1fr] lg:gap-12">
          {/* Ingredients */}
          <aside className="rounded-3xl border border-orange-100 bg-white p-5 shadow-sm sm:p-7 lg:sticky lg:top-8 dark:border-gray-800 dark:bg-gray-900">
            <div className="mb-6">
              <h2 className="text-2xl font-bold">Ingredients</h2>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                {recipe.ingredients.length} ingredients
              </p>
            </div>

            <div className="space-y-3">
              {recipe.ingredients.map((ingredient, index) => {
                const isChecked = checkedIngredients.includes(ingredient)

                return (
                  <button
                    key={`${ingredient}-${index}`}
                    type="button"
                    onClick={() => toggleIngredient(ingredient)}
                    className="flex w-full items-center gap-3 rounded-xl p-2 text-left transition hover:bg-orange-50 dark:hover:bg-gray-800"
                  >
                    <span
                      className={`flex size-6 shrink-0 items-center justify-center rounded-full border transition ${
                        isChecked
                          ? "border-orange-500 bg-orange-500 text-white"
                          : "border-gray-300 dark:border-gray-600"
                      }`}
                    >
                      {isChecked && <Icons.check size={14} />}
                    </span>

                    <span
                      className={`text-sm sm:text-base ${
                        isChecked
                          ? "text-gray-400 line-through"
                          : "text-gray-700 dark:text-gray-200"
                      }`}
                    >
                      {ingredient}
                    </span>
                  </button>
                )
              })}
            </div>

            <Separator className="my-6 dark:bg-gray-700" />

            <p className="text-xs leading-5 text-gray-500 dark:text-gray-400">
              Tip: Check off each ingredient as you prepare it.
            </p>
          </aside>

          {/* Instructions */}
          <section className="min-w-0 rounded-3xl border border-orange-100 bg-white p-5 shadow-sm sm:p-8 lg:p-10 dark:border-gray-800 dark:bg-gray-900">
            <div className="mb-8">
              <h2 className="text-2xl font-bold sm:text-3xl">
                Cooking Instructions
              </h2>

              <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                Follow these steps to prepare your recipe.
              </p>
            </div>

            <div className="text-[15px] leading-8 wrap-break-word whitespace-pre-wrap text-gray-700 sm:text-base sm:leading-9 dark:text-gray-300">
              {recipe.content}
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}

export default PostDetailCard
