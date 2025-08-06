import { toast } from 'sonner';
import { ZodError } from 'zod';

export class ApiError extends Error {
  public errors: object;
  public status: number;
  public title: string;
  public traceId: string;
  public type: string;

  constructor(apiErrorMessage: ApiError) {
    super(apiErrorMessage.title);
    this.errors = apiErrorMessage.errors;
    this.status = apiErrorMessage.status;
    this.title = apiErrorMessage.title;
    this.traceId = apiErrorMessage.traceId;
    this.type = apiErrorMessage.type;

    // Set the prototype explicitly for extending built-in classes
    Object.setPrototypeOf(this, ApiError.prototype);
  }

  public getErrors() {
    let message = '';

    Object.entries(this.errors).forEach(([key, value]) => {
      (value as Array<string>).forEach((error) => {
        message += `${key}: ${error}\n`;
      });
    });

    return message.trimEnd();
  }
}

export function handleError(error: unknown, properties: { overwriteMessage?: string } = {}) {
  let type = 'unknown';
  if (error instanceof Error) {
    type = error.name;
  }

  if (error instanceof ApiError) {
    // Custom error handling for handling an error from our API
    toast.error(properties.overwriteMessage ? properties.overwriteMessage : error.title, { description: error.getErrors() });
  } else if (error instanceof ZodError) {
    // Error thrown when the response does not match the expected schema
    toast.error(
      properties.overwriteMessage
        ? properties.overwriteMessage
        : 'Error transforming response into expected object',
      {
        description: error.issues.map((e) => `${e.code}: ${e.path[1].toString()} is ${e.message}`).join('\n'),
      },
    );
  } else if (error instanceof TypeError) {
    // TypeError can be thrown by fetch.Response.json() for the following reasons
    // https://developer.mozilla.org/en-US/docs/Web/API/Response/json#exceptions
    // 1. Response body is disturbed or locked (i.e. the function is run more than once, or it was not properly awaited and it collides with itself)
    // 2. There was an error decoding the body content (for example, because the Content-Encoding header is incorrect).
    toast.error(
      properties.overwriteMessage
        ? properties.overwriteMessage
        : 'Error thrown while decoding response. Please try again',
    );
    console.error(error); // Log the error to the console for visibility as to why this happened
  } else if (error instanceof SyntaxError) {
    // SyntaxError can be thrown by Response.json() if the body can not be transformed into a JSON object
    toast.error(
      properties.overwriteMessage
        ? properties.overwriteMessage
        : 'Response could not be transformed into a JSON object. Please try again',
    );
    console.error(error); // Log the error to the console for visibility as to why this happened
  } else {
    // Handle other types of errors
    toast.error(
      properties.overwriteMessage
        ? properties.overwriteMessage
        : 'An unexpected error occurred. Please try again',
    );
    console.error(error); // Log the error to the console for visibility as to why this happened
  }

  // Return the error again in case we need to modify something about the error here and pass it back out
  return [error, type];
}
