import { useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
// import { createAuthClient } from "better-auth/client"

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
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Link, useNavigate } from "react-router"
import { useState } from "react"
import PasswordInput from "./PasswordInput"
import { toast } from "../ui/toast"
import { authClient } from "@/lib/auth-client"
import { Icons } from "../icons/icon"
import { AxiosError } from "axios"
import googleLogo from "@/assets/images/google-logo.webp"
import { useAuthStore } from "@/store/authStore"

const signUpSchema = z.object({
  name: z.string().trim().nonempty("Full name is required!"),
  email: z.email({
    error: "Email format is invalid",
  }),

  password: z.string().trim().nonempty("Password is required!"),
  confirmPassword: z.string().trim().nonempty("Confirm password is required!"),
})

// type
type SignUpType = z.infer<typeof signUpSchema>

export function SignupForm({ ...props }: React.ComponentProps<typeof Card>) {
  const [confirmPassErr, setConfirmPassErr] = useState("")
  const { setEmailAndStatus } = useAuthStore()
  const navigate = useNavigate()
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignUpType>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  })

  //   On submit
  const onSubmit = async (values: SignUpType) => {
    if (values.password !== values.confirmPassword) {
      setConfirmPassErr("Password and confirm password do not match!")
      return
    }

    try {
      const { data, error } = await authClient.signUp.email({
        name: values.name,
        email: values.email,
        password: values.password,
      })

      if (error) {
        toast.add({
          type: "error",
          description: error.message,
        })
        return
      }
      setConfirmPassErr("")
      setEmailAndStatus(data.user.email, "verifyOtp")
      navigate("/signup/verify-otp")
    } catch (error) {
      if (error instanceof AxiosError) {
        return toast.add({
          type: "error",
          description:
            error.response?.data.message ||
            error.message ||
            "Account creation failed.",
        })
      }
      return toast.add({
        type: "error",
        description: "Somthing went wrong.",
      })
    }
  }

  // Continue with google
  const google = async () => {
    await authClient.signIn.social({
      provider: "google",
      callbackURL: `${window.location.origin}/`,
      errorCallbackURL: `${window.location.origin}/signin`,
    })
  }
  return (
    <div className="w-full md:w-1/2">
      <Card {...props} className="">
        <CardHeader>
          <CardTitle>Create an account</CardTitle>
          <CardDescription>
            Enter your information below to create your account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)}>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="name">Full Name</FieldLabel>
                <Input
                  {...register("name")}
                  id="name"
                  type="text"
                  placeholder="John Doe"
                />
                {errors.name && (
                  <FieldDescription className="min-h-4 text-xs font-bold text-red-600">
                    {errors.name.message}
                  </FieldDescription>
                )}
              </Field>
              <Field>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input
                  {...register("email")}
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                />
                {errors.email && (
                  <FieldDescription className="min-h-4 text-xs font-bold text-red-600">
                    {errors.email.message}
                  </FieldDescription>
                )}
              </Field>
              <Field>
                <FieldLabel htmlFor="password">Password</FieldLabel>
                <PasswordInput {...register("password")} id="password" />
                {errors.password && (
                  <FieldDescription className="text-xs font-bold text-red-600">
                    {errors.password.message}
                  </FieldDescription>
                )}
              </Field>
              <Field>
                <FieldLabel htmlFor="confirm-password">
                  Confirm Password
                </FieldLabel>
                <PasswordInput
                  {...register("confirmPassword")}
                  id="confirm-password"
                />
                {(errors.confirmPassword || confirmPassErr) && (
                  <FieldDescription className="text-xs font-bold text-red-600">
                    {errors.confirmPassword?.message ?? confirmPassErr}
                  </FieldDescription>
                )}
              </Field>
              <FieldGroup>
                <Field>
                  <Button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? (
                      <>
                        <Icons.loading className="animate-spin" />
                        <span>Requesting...</span>
                      </>
                    ) : (
                      "Create account"
                    )}
                  </Button>
                  <Button
                    variant="outline"
                    type="button"
                    onClick={google}
                    className="text-[17px]"
                  >
                    Continue with Google
                    <img
                      src={googleLogo}
                      alt="Google logo"
                      className="flex size-5 items-center gap-1"
                    />
                  </Button>
                  <FieldDescription className="px-6 text-center">
                    Already have an account? <Link to="/signin">Sign in</Link>
                  </FieldDescription>
                </Field>
              </FieldGroup>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
