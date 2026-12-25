import nodemailer from "nodemailer";
import ejs from "ejs";
import path from "node:path";
// import { errorResponse } from "./errorResponse.ts";

export const sendEmail = async ({
  to,
  viewFileName,
  subject,
  otp,
}: {
  to: string;
  subject: string;
  viewFileName: string;
  otp: string;
}) => {
  try {
    const transport = nodemailer.createTransport({
      service: "gmail",
      secure: true,
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    });

    const dataString = await ejs.renderFile(
      path.join(process.cwd(), "src", "views", `${viewFileName}.ejs`),
      { otp },
    );

    await transport.sendMail({
      from: "recipes_team@gmail",
      to,
      subject,
      html: dataString,
    });
  } catch (error) {
    console.error("sendEmail failed:", error);
    throw error;
    // errorResponse(500, "Unable to send email. Please try again later.");
  }
};
