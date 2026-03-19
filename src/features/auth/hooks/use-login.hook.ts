import { useMutation } from "@tanstack/react-query";
import { login } from "../api/login";
import { setToken } from "../utils/token-storage";
import { AuthResponse, LoginDto } from "../types/auth.types";
import { useRouter } from "next/navigation";

export const useLogin = () => {
  const router = useRouter();
  return useMutation<AuthResponse, Error, LoginDto>({
    mutationFn: login,
    onSuccess: (data) => {
      setToken(data.token);
      router.push("/dashboard");
    },
  });
};
