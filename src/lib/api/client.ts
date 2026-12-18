// src/lib/api/client.ts

import axios, { AxiosInstance, AxiosRequestConfig } from "axios";
import { toast } from "sonner";
import { getToken } from "@/lib/auth/token";

// ─── Extend Axios request configuration ────────────────────

declare module "axios" {
  interface AxiosRequestConfig {
    skipAuth?: boolean;
  }
}

// ─── Type augmentation for unwrapped responses ──────────────

interface UnwrappedInstance extends AxiosInstance {
  get<T = unknown, R = T, D = unknown>(
    url: string,
    config?: AxiosRequestConfig<D>,
  ): Promise<R>;

  post<T = unknown, R = T, D = unknown>(
    url: string,
    data?: D,
    config?: AxiosRequestConfig<D>,
  ): Promise<R>;

  put<T = unknown, R = T, D = unknown>(
    url: string,
    data?: D,
    config?: AxiosRequestConfig<D>,
  ): Promise<R>;

  patch<T = unknown, R = T, D = unknown>(
    url: string,
    data?: D,
    config?: AxiosRequestConfig<D>,
  ): Promise<R>;

  delete<T = unknown, R = T, D = unknown>(
    url: string,
    config?: AxiosRequestConfig<D>,
  ): Promise<R>;
}

// ─── Main API instance (RBAC backend) ───────────────────────

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_BASE_URL,
  withCredentials: false,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
}) as UnwrappedInstance;

// ─── STEM-A-Girl API instance ───────────────────────────────

export const stemApi = axios.create({
  baseURL: process.env.NEXT_PUBLIC_STEM_A_GIRL_BASE_URL,
  withCredentials: false,
  headers: {
    Accept: "application/json",
  },
}) as UnwrappedInstance;

// ─── Routes that do not require authentication ──────────────

const publicRoutes = ["/auth/login", "/users/accept", "/users/decline"];

// ─── Main API request interceptor ───────────────────────────

api.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = getToken();

    const isPublic = publicRoutes.some((route) => config.url?.includes(route));

    if (token && !isPublic && !config.skipAuth) {
      config.headers.set("Authorization", `Bearer ${token}`);
    }

    if (config.skipAuth) {
      config.headers.delete("Authorization");
    }
  }

  return config;
});

// ─── Main API response interceptor ──────────────────────────

let handlingAuthError = false;

api.interceptors.response.use(
  (response) => {
    // Special handling for logs endpoint
    if (response.config.url?.includes("/logs")) {
      return response.data;
    }

    // Special handling for users list endpoint
    if (/\/users(\?.*)?$/.test(response.config.url ?? "")) {
      return response.data;
    }

    const responseBody = response.data;

    // Handle paginated responses
    if (
      responseBody &&
      typeof responseBody === "object" &&
      "data" in responseBody &&
      "pagination" in responseBody
    ) {
      return {
        data: responseBody.data,
        pagination: responseBody.pagination,
      };
    }

    // Unwrap standard responses
    if (
      responseBody &&
      typeof responseBody === "object" &&
      "data" in responseBody
    ) {
      return responseBody.data;
    }

    return responseBody;
  },

  (error) => {
    const status = error?.response?.status;
    const requestUrl = error.config?.url ?? "";

    const backendMessage = error?.response?.data?.message;

    const message =
      backendMessage || "You do not have permission to perform this action.";

    const isPublicUrl =
      error.config?.skipAuth ||
      publicRoutes.some((route) => requestUrl.includes(route));

    if (typeof window !== "undefined" && !isPublicUrl) {
      if (status === 401) {
        if (!handlingAuthError) {
          handlingAuthError = true;

          toast.error("Session expired", {
            description: "Please log in again to continue.",
          });

          setTimeout(() => {
            window.location.href = "/login";
          }, 1000);
        }
      } else if (status === 403) {
        toast.error("Permission Denied", {
          description: message,
        });

        console.error(
          `[403 Forbidden] Path: ${requestUrl}`,
          error.response?.data,
        );
      }
    }

    return Promise.reject(error);
  },
);

// ─── STEM-A-Girl API request interceptor ────────────────────

stemApi.interceptors.request.use(
  (config) => {
    if (typeof window !== "undefined") {
      const token = getToken();

      if (config.skipAuth) {
        config.headers.delete("Authorization");

        return config;
      }

      if (token) {
        config.headers.set("Authorization", `Bearer ${token}`);
      }
    }

    return config;
  },

  (error) => {
    return Promise.reject(error);
  },
);

// ─── STEM-A-Girl API response interceptor ───────────────────

stemApi.interceptors.response.use(
  (response) => {
    const responseBody = response.data;

    // Preserve pagination information
    if (
      responseBody &&
      typeof responseBody === "object" &&
      "data" in responseBody &&
      ("pagination" in responseBody ||
        "totalPages" in responseBody ||
        "currentPage" in responseBody)
    ) {
      return responseBody;
    }

    // Unwrap standard API responses
    if (
      responseBody &&
      typeof responseBody === "object" &&
      "data" in responseBody
    ) {
      return responseBody.data;
    }

    return responseBody;
  },

  (error) => {
    const status = error?.response?.status;

    const message =
      error?.response?.data?.message ||
      error?.response?.data?.error ||
      "STEM-A-Girl request failed.";

    if (status === 401) {
      toast.error("Unauthorized", {
        description: "Unable to authenticate your request.",
      });
    } else if (status === 403) {
      toast.error("Permission Denied", {
        description: message,
      });
    } else {
      toast.error(message);
    }

    return Promise.reject(error);
  },
);
