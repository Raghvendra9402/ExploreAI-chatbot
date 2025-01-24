"use client";
import { Button } from "./ui/button";
import Toggle from "./toggle-button";
import Link from "next/link";
import { UserButton, useSession } from "@clerk/nextjs";

export function Social() {
  const { isSignedIn } = useSession();

  return (
    <div className="flex flex-row items-center gap-2">
      <Toggle />

      {!isSignedIn ? (
        <>
          <Link href={"/sign-in"}>
            <Button>LogIn</Button>
          </Link>
          <Link href={"/sign-up"}>
            <Button variant={"secondary"}>SignUp</Button>
          </Link>{" "}
        </>
      ) : (
        <UserButton />
      )}
    </div>
  );
}
