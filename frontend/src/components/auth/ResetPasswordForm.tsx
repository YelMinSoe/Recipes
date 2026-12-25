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
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"

import { Icons } from "../icons/icon"
import { authClient } from "@/lib/auth-client"

import { AxiosError } from "axios"
import { useNavigate } from "react-router"
import { toast } from "sonner"
import { useAuthStore } from "@/store/authStore"
import PasswordInput from "./PasswordInput"

//zod
const resetPasswordSchema = z.object({
  password: z.string().trim().nonempty("Password is required!"),
})

// type
type ResetPasswordType = z.infer<typeof resetPasswordSchema>

export function ResetPasswordForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const navigate = useNavigate()
  const { email, otp, clearAuth } = useAuthStore()
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordType>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      password: "",
    },
  })
  //   On submit
  const onSubmit = async (values: ResetPasswordType) => {
    try {
      const { data, error } = await authClient.emailOtp.resetPassword({
        email: String(email),
        otp: String(otp),
        password: values.password,
      })
      if (error) {
        return toast.error(error.message || "Reset password failed")
      }
      console.log(data.success)
      toast.success("Password reset successfully.")
      clearAuth()
      navigate("/signin")
    } catch (error) {
      if (error instanceof AxiosError) {
        return toast.error(
          error.response?.data.message || "Reset password failed."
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
                  <FieldLabel htmlFor="email">New password</FieldLabel>
                  <PasswordInput {...register("password")} id="password" />
                </Field>
                {errors.password && (
                  <FieldError className="text-xs font-bold text-red-500">
                    {errors.password.message}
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
                        <Icons.loading />
                        Submitting ...
                      </>
                    ) : (
                      "Reset"
                    )}
                  </Button>
                </Field>
              </FieldGroup>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
