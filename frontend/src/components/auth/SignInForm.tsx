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
import googleLogo from "@/assets/images/google-logo.webp"
import PasswordInput from "./PasswordInput"
import { Icons } from "../icons/icon"
import { authClient } from "@/lib/auth-client"

import { AxiosError } from "axios"
import { Link, useNavigate } from "react-router"
import { toast } from "sonner"
const signInSchema = z.object({
  email: z.email("Invalid email!").nonempty("Email is required!"),
  password: z.string().trim().nonempty("password is required!"),
})

// type
type SignInType = z.infer<typeof signInSchema>

export function SignInForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const navigate = useNavigate()
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignInType>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  })
  //   On submit
  const onSubmit = async (values: SignInType) => {
    try {
      const { error } = await authClient.signIn.email({
        email: values.email,
        password: values.password,
      })
      if (error) {
        return toast.error(error.message || "Invalid email or password.")
      }
      toast.success("Sign in successfully.")
      navigate("/")
    } catch (error) {
      if (error instanceof AxiosError) {
        return toast.error(error.response?.data.message || "Sign in Failed")
      }
      return toast.error("Somethind went wrong.")
    }
  }
  return (
    <div className="w-full md:w-1/2">
      <div className={cn("flex flex-col gap-6", className)} {...props}>
        <Card>
          <CardHeader>
            <CardTitle>Login to your account</CardTitle>
            <CardDescription>
              Enter your email below to login to your account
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
                    placeholder="m@example.com"
                  />
                </Field>
                {errors.email && (
                  <FieldError className="text-xs font-bold text-red-500">
                    {errors.email.message}
                  </FieldError>
                )}

                <Field>
                  <div className="flex items-center">
                    <FieldLabel htmlFor="password">Password</FieldLabel>
                    <Link
                      to="/forget-password"
                      className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                    >
                      Forgot your password?
                    </Link>
                  </div>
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
                        Requesting ...
                      </>
                    ) : (
                      "Sign in"
                    )}
                  </Button>
                  <Button
                    variant="outline"
                    type="button"
                    className="cursor-pointer text-[17px]"
                  >
                    Continue with Google
                    <img
                      src={googleLogo}
                      alt="Google logo"
                      className="flex size-5 items-center gap-1"
                    />
                  </Button>
                  <FieldDescription className="text-center">
                    Don&apos;t have an account?{" "}
                    <Link to="/signup">Sign up</Link>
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
