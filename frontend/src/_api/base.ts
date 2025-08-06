import { z } from "zod";
import { ApiError } from "./ApiError";

const getBaseUrl = () => {
  if (process.env.NODE_ENV === "development") {
    return "http://localhost:5276/api";
  } else {
    return "/api";
  }
};

export function baseConfig(
  method: "GET" | "POST" | "DELETE" | "PUT" | "PATCH",
  body?: object,
): RequestInit {
  return {
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    credentials: "include",
    method: method,
    ...(body ? { body: JSON.stringify(body) } : {}),
  };
}

export function buildUrl({
  endpoint,
  params,
}: {
  endpoint: string;
  params?: Record<string, string>;
}): string {
  let link: string = getBaseUrl();

  if (endpoint[0] === "/") {
    link = `${link}${endpoint}`;
  } else {
    link = `${link}/${endpoint}`;
  }

  if (params) {
    const query = new URLSearchParams(Object.entries(params)).toString();
    link = `${link}?${query}`;
  }

  return link;
}

async function CheckResponse(response: Response) {
  if (!response.ok) {
    switch (response.status) {
      case 401:
        window.location.href = '/login?unauthorized';
        throw new ApiError({
          status: response.status,
          title: 'Unauthorized',
          type: 'Unauthorized',
        } as ApiError);
      default:
        throw new ApiError(await response.json());
    }
  }

  return response;
}

export const handleResponse = async <TResponse>(args: {
  response: Response;
  dataValidator?: z.ZodTypeAny;
}): Promise<TResponse> => {
  await CheckResponse(args.response);

  if (args.dataValidator) {
    const body = await args.response.json();
    console.log(body);
    args.dataValidator.parse(body);
    return body as TResponse;
  }

  return args.response.status as TResponse;
};

export const handleGetRequest = async <TResponse = number>({
  endpoint,
  params,
  validator,
}: {
  endpoint: string;
  params?: Record<string, string>;
  validator?: z.ZodTypeAny;
}) => {
  const response = await fetch(
    buildUrl({ endpoint, params }),
    baseConfig("GET"),
  );
  return handleResponse<TResponse>({ response, dataValidator: validator });
};

export const handlePostRequest = async <TResponse = number>({
  endpoint,
  params,
  body,
  validator,
}: {
  endpoint: string;
  params?: Record<string, string>;
  body: object;
  validator?: z.ZodTypeAny;
}) => {
  const response = await fetch(
    buildUrl({ endpoint, params }),
    baseConfig("POST", body),
  );
  return handleResponse<TResponse>({ response, dataValidator: validator });
};

export const handleDeleteRequest = async <TResponse = number>({
  endpoint,
  params,
  validator,
}: {
  endpoint: string;
  params?: Record<string, string>;
  validator?: z.ZodTypeAny;
}) => {
  const response = await fetch(
    buildUrl({ endpoint, params }),
    baseConfig("DELETE"),
  );
  return handleResponse<TResponse>({ response, dataValidator: validator });
};

export const handlePutRequest = async <TResponse = number>({
  endpoint,
  body,
  params,
  validator,
}: {
  endpoint: string;
  body?: object;
  params?: Record<string, string>;
  validator?: z.ZodTypeAny;
}) => {
  const response = await fetch(
    buildUrl({ endpoint, params }),
    baseConfig("PUT", body),
  );
  return handleResponse<TResponse>({ response, dataValidator: validator });
};

export const handlePatchRequest = async <TResponse = number>({
  endpoint,
  body,
  params,
  validator,
}: {
  endpoint: string;
  body?: object;
  params?: Record<string, string>;
  validator?: z.ZodTypeAny;
}) => {
  const response = await fetch(
    buildUrl({ endpoint, params }),
    baseConfig("PATCH", body),
  );
  return handleResponse<TResponse>({ response, dataValidator: validator });
};
