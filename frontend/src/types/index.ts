export interface RecipeProps {
  id: string
  title: string
  content: string
  ingredients: string[]
  image: {
    path: string
  }
  formattedUpdatedAt: string
}
export interface RecipeDetailProps extends RecipeProps {
  author: {
    name: string
  }
  updatedAt: string
}
