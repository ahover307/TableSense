"use client";

import {
  LoginRequest,
  LoginRequestValidator,
} from "@/_api/Routes/Auth/Auth.schemas";
import { useMutation } from "@tanstack/react-query";
import { LoginApi } from "@/_api/Routes/Auth/Auth.api";
import { Button } from "@/components/ui/button";
import createForm from "@/components/Forms/Form/Form";
import { toast } from "sonner";
import { useUserStore } from "@/stores";

const Form = createForm<LoginRequest>();

export default function LoginPage() {
  const setUser = useUserStore((state) => state.setUser);

  const loginMutation = useMutation({
    mutationFn: async (data: LoginRequest) => {
      const response = await LoginApi.login(data);
      setUser(response);
      return response;
    },
    onSuccess: (data) => {
      toast.success(`Welcome ${data.firstName} - Logged in successfully, redirecting...`);
      setTimeout(() => {
        window.location.href = "/";
      }, 5000);
    },
    onError: (data) => {
      console.log("error");
      console.log(data);
    }
  });

  return (
    <div>
      <h5>Login</h5>
      <Form
        schema={LoginRequestValidator}
        onSubmit={(data) => loginMutation.mutate(data)}
      >
        {loginMutation.isError && <div>{loginMutation.error.message}</div>}
        <Form.Text name="username" label="Username" />
        <Form.Text type={"password"} name="password" label="Password" />
        <Button type={"submit"}>{loginMutation.isPending ? <span>loading</span> : <span>Submit</span>}</Button>
      </Form>
    </div>
  );
}
