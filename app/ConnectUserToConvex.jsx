"use client";
import { useUser } from "@clerk/nextjs";
import { useMutation } from "convex/react";
import { api } from "../convex/_generated/api";
import { useEffect } from "react";

function ConnectUserToConvex() {
  const { user } = useUser();
  const updateUser = useMutation(api.users.updateUser);

  useEffect(() => {
    if (!user) {
      return;
    }
    const syncUser = async () => {
      try {
        await updateUser({
          userId: user.id,
          name: user.firstName || "",
          email: user.primaryEmailAddresses?.[0]?.emailAddress || "",
        });
      } catch (error) {
        console.log("Error Syncing user : ", error);
      }
    };

    syncUser();
  }, [user, updateUser]);
  return null;
}

export default ConnectUserToConvex;
