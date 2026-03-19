import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { register } from "../api/register";
import { setToken } from "../utils/token-storage";
import { AuthResponse, LoginDto } from "../types/auth.types";

export function useRegister() {
  const router = useRouter();

  return useMutation<AuthResponse, Error, LoginDto>({
    mutationFn: register,
    onSuccess: (data) => {
      setToken(data.token);

      // redirect after successful registration
      router.replace("/");
    },
  });
}
