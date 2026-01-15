import { HttpInterceptorFn } from "@angular/common/http";
import { inject } from "@angular/core";
import { Router } from "@angular/router";
import { catchError } from "rxjs/operators";
import { throwError } from "rxjs";

/**
 * HTTP Interceptor for JWT Authentication
 *
 * This interceptor automatically:
 * 1. Adds the JWT token to all HTTP requests (except login)
 * 2. Handles 401 (Unauthorized) errors by redirecting to login
 * 3. Handles 403 (Forbidden) errors by showing an error message
 */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  // Inject the Router service to navigate between pages
  const router = inject(Router);

  const token = localStorage.getItem("token");

  const isLoginRequest = req.url.includes("/api/auth/login");

  let authReq = req;
  if (token && !isLoginRequest) {
    authReq = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`,
      },
    });
  }

  // Send the request and handle errors
  return next(authReq).pipe(
    catchError((error) => {
      // Handle 401 Unauthorized - token is invalid or expired
      if (error.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("currentUser");

        router.navigate(["/login"]);

        console.error("Unauthorized - Redirecting to login");
      }

      // Handle 403 Forbidden - user doesn't have permission
      if (error.status === 403) {
        console.error(
          "Forbidden - You do not have permission to access this resource",
        );

        router.navigate(["/unauthorized"]);
      }

      return throwError(() => error);
    }),
  );
};
