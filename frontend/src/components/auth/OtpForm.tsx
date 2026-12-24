import { z } from "zod"
import { Controller, useForm } from "react-hook-form"
import { AxiosError } from "axios"

// Local imports
import { REGEXP_ONLY_DIGITS } from "input-otp"
import { Field, FieldDescription, FieldError } from "@/components/ui/field"
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp"
import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "../ui/button"
import { Icons } from "../icons/icon"
import { authClient } from "@/lib/auth-client"
import { useAuthStore } from "../../store/authStore"
import { toast } from "../ui/toast"
import { useNavigate } from "react-router"

const otpSchema = z.object({
  otp: z
    .string()
    .length(6, "OTP must be exactly 6 digits")
    .regex(/^\d{6}$/, "OTP must contain only numbers"),
})
// type
type OtpInputType = z.infer<typeof otpSchema>

export function OtpForm() {
  const { email, clearEmail } = useAuthStore()
  const navigate = useNavigate()

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<OtpInputType>({
    resolver: zodResolver(otpSchema),
    defaultValues: {
      otp: "",
    },
  })
  console.log(email)
  const onSubmit = async (values: OtpInputType) => {
    try {
      const { error } = await authClient.emailOtp.verifyEmail({
        email: String(email),
        otp: values.otp,
      })
      if (error) {
        toast.add({
          type: "error",
          description: error.message || "Verification failed!",
        })
        return
      }
      toast.add({
        type: "success",
        description: "Created account successfully.",
      })
      clearEmail()

      navigate("/")
    } catch (error) {
      if (error instanceof AxiosError) {
        return toast.add({
          type: "error",
          description:
            error.response?.data.message ||
            error.message ||
            "OTP verification failed!",
        })
      }
      return toast.add({
        type: "error",
        description: "Something went wrong",
      })
    }
  }
  return (
    <div className="flex w-full items-center justify-center p-4">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex w-full max-w-md flex-col items-center rounded-2xl border bg-card/95 p-8 shadow-2xl backdrop-blur-md sm:p-10"
      >
        {/* Icon */}
        <div className="mb-6 flex size-16 items-center justify-center rounded-2xl bg-primary/10">
          <Icons.mail className="size-8 text-primary" />
        </div>

        {/* Heading */}
        <h1 className="text-2xl font-bold tracking-tight">Verify your email</h1>

        <p className="mt-2 max-w-xs text-center text-sm leading-relaxed text-muted-foreground">
          We've sent a verification code to your email address. Please enter the
          6-digit code below.
        </p>

        {/* OTP Input */}
        <Field className="mt-8 w-full items-center">
          <Controller
            name="otp"
            control={control}
            render={({ field }) => (
              <InputOTP
                id="digits-only"
                maxLength={6}
                pattern={REGEXP_ONLY_DIGITS}
                value={field.value}
                onChange={field.onChange}
                onBlur={field.onBlur}
              >
                <InputOTPGroup className="ml-1 md:ml-4 md:gap-2">
                  <InputOTPSlot
                    index={0}
                    className="size-10 border text-lg font-semibold shadow-sm sm:size-12"
                  />
                  <InputOTPSlot
                    index={1}
                    className="size-10 border text-lg font-semibold shadow-sm sm:size-12"
                  />
                  <InputOTPSlot
                    index={2}
                    className="size-10 border text-lg font-semibold shadow-sm sm:size-12"
                  />
                  <InputOTPSlot
                    index={3}
                    className="size-10 border text-lg font-semibold shadow-sm sm:size-12"
                  />
                  <InputOTPSlot
                    index={4}
                    className="size-10 border text-lg font-semibold shadow-sm sm:size-12"
                  />
                  <InputOTPSlot
                    index={5}
                    className="size-10 border text-lg font-semibold shadow-sm sm:size-12"
                  />
                </InputOTPGroup>
              </InputOTP>
            )}
          />

          {errors.otp && (
            <FieldError className="mt-3">{errors.otp.message}</FieldError>
          )}
        </Field>

        <FieldDescription className="mt-5 text-center text-xs">
          The verification code is valid for a limited time.
        </FieldDescription>

        {/* Submit */}
        <Button
          type="submit"
          className="mt-7 h-11 w-full font-semibold"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <Icons.loading className="animate-spin" />
              <span>Verifying...</span>
            </>
          ) : (
            "Verify email"
          )}
        </Button>

        <p className="mt-6 text-center text-xs text-muted-foreground">
          Didn't receive the code? Check your spam folder.
        </p>
      </form>
    </div>
  )
}
