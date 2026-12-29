import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"

function PostCardSkeleton() {
  return (
    <div className="">
      <Card className="w-full max-w-xs">
        <CardContent>
          <Skeleton className="aspect-video w-full" />
        </CardContent>
        <CardHeader>
          <Skeleton className="h-4 w-2/3" />
          <Skeleton className="h-4 w-1/2" />
        </CardHeader>
      </Card>
    </div>
  )
}

export default function PostCardSkeletonList() {
  return (
    <div className="mt-16 grid grid-cols-1 gap-5 px-8 sm:grid-cols-2 lg:grid-cols-3 lg:pr-24 lg:pl-28">
      {Array.from({ length: 6 }).map((_, i) => (
        <PostCardSkeleton key={i} />
      ))}
    </div>
  )
}
