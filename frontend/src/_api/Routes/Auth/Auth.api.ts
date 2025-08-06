import { handlePostRequest } from "@/_api/base";
import {
  UserObject,
  UserObjectValidator,
} from "@/_api/Routes/Auth/Auth.schemas";

export abstract class LoginApi {
  private static controller = 'auth'

  public static async login(data: {
    username: string;
    password: string;
  }): Promise<UserObject> {
    return handlePostRequest<UserObject>({
      endpoint: `${LoginApi.controller}/login`,
      body: {
        username: data.username.trim(),
        password: data.password.trim(),
      },
      validator: UserObjectValidator,
    });
  }
}
