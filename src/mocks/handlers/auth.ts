import { AuthResponse, RegisterDto } from "@/features/auth/types/auth.types";
import { http, HttpResponse } from "msw";

export const authHandlers = [
  http.post("/api/auth/login", async ({ request }) => {
    const body = await request.json();

    const { email, password } = body as {
      email: string;
      password: string;
    };

    console.log("Login attempt:", { email, password });

    if (email === "asd" && password === "asd") {
      return HttpResponse.json({
        token: "fake-jwt-token",
        user: {
          id: "1",
          name: "Dev User",
          email,
        },
      });
    }

    return new HttpResponse("Invalid credentials", {
      status: 401,
    });
  }),
  http.get("/api/auth/me", ({ request }) => {
    const authHeader = request.headers.get("authorization");

    if (!authHeader) {
      return new HttpResponse("Unauthorized", { status: 401 });
    }

    return HttpResponse.json({
      id: "1",
      name: "Dev User",
      email: "dev@test.com",
    });
  }),
  http.post<never, RegisterDto, AuthResponse | string>(
    "/api/auth/register",
    async ({ request }) => {
      const body = await request.json();

      const { email, password } = body as {
        email: string;
        password: string;
      };

      if (email && password) {
        return HttpResponse.json({
          token: "fake-jwt-token",
          user: {
            id: "1",
            name: "Dev User",
            email,
          },
        });
      }

      return new HttpResponse("Invalid data", {
        status: 400,
      });
    },
  ),
];
