import { useFetcher, type ActionFunctionArgs } from "react-router"

// Local imports
import { Icons } from "../icons/icon"
import { api } from "@/api"
import { AxiosError } from "axios"
import { toast } from "sonner"
import { queryClient } from "@/api/query"

const AddToSave = ({
  title,
  isSaved,
  postId,
}: {
  title: string
  isSaved: boolean
  postId: string
}) => {
  const fetcher = useFetcher({ key: `post:${postId}` })

  let save = isSaved
  if (fetcher.formData) {
    save = fetcher.formData.get("isSaved") === "true"
  }

  return (
    <fetcher.Form method="post" action={`/recipes/${postId}`}>
      <button
        name="isSaved"
        value={save ? "false" : "true"}
        aria-label={save ? "Unsave recipe" : "Save recipe"}
        title={save ? "Remove from saved" : "Add to save"}
        className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-2 text-sm font-semibold transition-all active:scale-95 ${
          save
            ? "border-gray-300 bg-gray-100 text-gray-700 hover:bg-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600"
            : "border-orange-200 bg-orange-50 text-orange-600 hover:border-orange-300 hover:bg-orange-100 dark:border-gray-700 dark:bg-gray-800 dark:text-orange-400 dark:hover:border-orange-500/40 dark:hover:bg-gray-700"
        }`}
      >
        {save ? (
          <Icons.bookmarkCheck className="size-4" />
        ) : (
          <Icons.bookmark className="size-4" />
        )}

        <span>{save ? "Saved" : title}</span>
      </button>
    </fetcher.Form>
  )
}
// Action
export const addToSaveAction = async ({
  request,
  params,
}: ActionFunctionArgs) => {
  const postId = params.postId
  if (!postId) {
    throw new Error("No post id provided")
  }
  const formData = await request.formData()
  const shouldSave = formData.get("isSaved") === "true"
  try {
    if (shouldSave) {
      await api.post("/api/users/post-save/save", { postId })
    } else {
      await api.delete("/api/users/post-save/unsave", {
        data: { postId },
      })
    }

    await Promise.all([
      queryClient.invalidateQueries({ queryKey: ["postDetail", postId] }),
      queryClient.invalidateQueries({
        queryKey: ["recipes", "infinite"],
      }),
    ])
    return null
  } catch (error) {
    if (error instanceof AxiosError) {
      console.log(error.response?.data.message)
      return toast.error(error.response?.data.message || "Action failed")
    }
    return toast.error("Something went wrong when add to save or unsave")
  }
}

export default AddToSave
