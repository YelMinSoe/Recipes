import { oneRecipeQuery, queryClient } from "@/api/query"
import PostDetailCard from "@/components/recipes/postDetailCard"
import { useSuspenseQuery } from "@tanstack/react-query"
import { useLoaderData, type LoaderFunctionArgs } from "react-router"

const RecipeDetails = () => {
  const { postId } = useLoaderData()
  const { data } = useSuspenseQuery(oneRecipeQuery(postId))

  console.log(data.recipe.image.path)
  return (
    <div className="">
      <PostDetailCard recipe={data.recipe} />
    </div>
  )
}

export const recipeDetailLoader = async ({ params }: LoaderFunctionArgs) => {
  if (!params.postId) {
    throw new Error("No post id provided")
  }
  await queryClient.query(oneRecipeQuery(params.postId))
  return { postId: params.postId }
}
export default RecipeDetails
