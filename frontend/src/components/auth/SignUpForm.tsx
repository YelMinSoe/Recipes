import { useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"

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
import { Link } from "react-router"
import { useState } from "react"
import PasswordInput from "./PasswordInput"

const signUpSchema = z.object({
  name: z.string().trim().nonempty("Full name is required!"),
  email: z.email("Email format is invalid").nonempty("Email is required!"),
  password: z.string().trim().nonempty("Password is required!"),
  confirmPassword: z.string().trim().nonempty("Confirm password is required!"),
})

// type
type SignUpType = z.infer<typeof signUpSchema>

export function SignupForm({ ...props }: React.ComponentProps<typeof Card>) {
  const [confirmPassErr, setConfirmPassErr] = useState("")
  const {
    register,
    handleSubmit,
    formState: { errors },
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
  const onSubmit = (data: SignUpType) => {
    if (data.password !== data.confirmPassword) {
      setConfirmPassErr("Password and confirm password do not match!")
      return
    }
    console.log(data)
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
                  <Button type="submit">Create Account</Button>
                  <Button variant="outline" type="button">
                    Sign up with Google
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
