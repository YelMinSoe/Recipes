export type RecipeProps = {
  id: string
  title: string
  content: string
  ingredients: string[]
  image: {
    path: string
  }
  formattedUpdatedAt: string
}
