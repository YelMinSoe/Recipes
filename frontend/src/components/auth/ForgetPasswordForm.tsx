import { cn } from "cn"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"

// Local imports
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"

import { Icons } from "../icons/icon"
import { authClient } from "@/lib/auth-client"

import { AxiosError } from "axios"
import { Link, useNavigate } from "react-router"
import { toast } from "sonner"
import { useAuthStore } from "@/store/authStore"

//zod
const forgetPasswordSchema = z.object({
  email: z.email("Invalid email!").nonempty("Email is required!"),
})

// type
type ForgetPasswordType = z.infer<typeof forgetPasswordSchema>

export function ForgetPasswordForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const navigate = useNavigate()
  const { setAuth } = useAuthStore()
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgetPasswordType>({
    resolver: zodResolver(forgetPasswordSchema),
    defaultValues: {
      email: "",
    },
  })
  //   On submit
  const onSubmit = async (values: ForgetPasswordType) => {
    try {
      const { error } = await authClient.emailOtp.requestPasswordReset({
        email: values.email,
      })
      if (error) {
        return toast.error(error.message || "Invalid email")
      }
      setAuth(values.email, "verifyOtp")
      navigate("/forget-password/verify-otp")
    } catch (error) {
      if (error instanceof AxiosError) {
        return toast.error(
          error.response?.data.message || "Reset password failed"
        )
      }
      return toast.error("Somethind went wrong.")
    }
  }
  return (
    <div className="w-full md:w-1/2">
      <div className={cn("flex flex-col gap-6", className)} {...props}>
        <Card>
          <CardHeader>
            <CardTitle>Reset password</CardTitle>
            <CardDescription>
              Enter your email below to reset password for your account
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)}>
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="email">Email</FieldLabel>
                  <Input
                    {...register("email")}
                    id="email"
                    type="email"
                    placeholder="example@example.com"
                  />
                </Field>
                {errors.email && (
                  <FieldError className="text-xs font-bold text-red-500">
                    {errors.email.message}
                  </FieldError>
                )}

                <Field>
                  <Button
                    type="submit"
                    className="cursor-pointer"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <Icons.loading className="animate-spin" />
                        Requesting ...
                      </>
                    ) : (
                      "Reset password"
                    )}
                  </Button>

                  <FieldDescription className="text-center">
                    Remember your password? <Link to="/signin">Sign in</Link>
                  </FieldDescription>
                </Field>
              </FieldGroup>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
