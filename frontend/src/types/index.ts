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
    id: string
    name: string
  }
  savedBy: [
    {
      userId: string
    },
  ]
  likedBy: [
    {
      userId: string
    },
  ]

  updatedAt: string
}
