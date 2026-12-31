export interface RecipeProps {
  id: string
  title: string
  content: string
  ingredients: string[]
  image: {
    path: string
  }
  savedBy: [
    {
      userId: string
    },
  ]
  formattedUpdatedAt: string
}
export interface RecipeDetailProps extends RecipeProps {
  author: {
    id: string
    name: string
  }

  updatedAt: string
}
