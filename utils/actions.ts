"use server";

import { auth } from "@/lib/auth";
import { APIError } from "better-auth/api";

import { redirect } from "next/navigation";

import prisma from "@/lib/prisma";

interface State {
  errorMessage?: string | null;
}

async function signUp(prevState: State, formdata: FormData) {
  const rawFormData = {
    firstName: formdata.get("firstname") as string,
    lastName: formdata.get("lastname") as string,
    password: formdata.get("pwd") as string,
    email: formdata.get("email") as string,
  };
  const { firstName, lastName, password, email } = rawFormData;

  try {
    const user = await auth.api.signUpEmail({
      body: {
        name: `${firstName} ${lastName}`,
        email,
        password,
      },
    });
    console.log("user created", user);
  } catch (error) {
    if (error instanceof APIError) {
      switch (error.status) {
        case "UNPROCESSABLE_ENTITY":
          return { errorMessage: "User already exists" };
        case "BAD_REQUEST":
          return { errorMessage: "Invalid Email" };
        default:
          return { errorMessage: "Something went wrong!!" };
      }
    }
    console.log("Something went wrong", error);
  }
  redirect("/dashboard");
}

async function signIn(prevState: State, formdata: FormData) {
  const rawFormData = {
    email: formdata.get("email") as string,
    password: formdata.get("pwd") as string,
  };
  const { email, password } = rawFormData;
  try {
    await auth.api.signInEmail({ body: { email, password } });
  } catch (error) {
    if (error instanceof APIError) {
      switch (error.status) {
        case "UNAUTHORIZED":
          return { errorMessage: "User Not Found." };
        case "BAD_REQUEST":
          return { errorMessage: "Invalid email." };
        default:
          return { errorMessage: "Something went wrong." };
      }
    }
    console.log("Something went wrong", error);
  }
  redirect("/dashboard");
}

const forgotAccount = async (email: string) => {
  try {
    const user = await prisma.user.findUnique({
      where: { email },
    });
    return user;
  } catch (error) {
    console.log("cannot find user", error);
  }
};

export { signUp, signIn, forgotAccount };
