
import { useEffect, useState } from "react";
import { getUserById } from "../api/userApi";
import type { User } from "../types/user";

function useUser(userId: number | null) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        setLoading(true);
        setError(null);

        if (!userId) {
          throw new Error("User ID not found");
        }

        const data = await getUserById(userId);

        setUser(data);
      } catch (error) {
        console.error("Profile API error:", error);
        setError("Failed to fetch user details");
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [userId]);

  return {
    user,
    loading,
    error,
  };
}

export default useUser;