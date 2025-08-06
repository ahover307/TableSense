"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { FieldValues, SubmitErrorHandler, SubmitHandler, useForm, UseFormProps } from "react-hook-form";
import { z } from "zod";
import { Form as F } from "@/components/ui/form";
import {
  forwardRef,
  ForwardRefExoticComponent,
  ReactNode,
  Ref,
  RefAttributes,
  useImperativeHandle,
  useState
} from "react";
import { toast } from "sonner";
import { BooleanField, NumberField, TextField } from "@/components/Forms/Form/Fields";
import { LoginRequest } from "@/_api/Routes/Auth/Auth.schemas";

export interface FormRef {
  handleSubmit: () => void;
  //TODO Can add other things like set value and watch later
}

interface Props<TFormValues extends FieldValues> {
  schema: z.ZodType<TFormValues, Partial<TFormValues>>;
  onSubmit: SubmitHandler<TFormValues>;
  onError?: SubmitErrorHandler<FieldValues>;
  children: ReactNode;
  initialValues?: Partial<UseFormProps<TFormValues>["defaultValues"]>;
}

const FormBase = <TFormValues extends FieldValues>(
  props: Props<TFormValues>,
  ref: Ref<FormRef>,
) => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm({
    resolver: zodResolver(props.schema),
    defaultValues: props.initialValues,
  });

  useImperativeHandle(ref, () => ({
    handleSubmit: () => {
      form.handleSubmit(onSubmit)();
    },
  }));

  const onSubmit: SubmitHandler<TFormValues> = (data) => {
    // Don't allow multiple submissions
    if (isSubmitting) return;

    setIsSubmitting(true);
    props.onSubmit(data);
    setIsSubmitting(false);
  };

  const onError: SubmitErrorHandler<TFormValues> = (e) => {
    toast.error("Form Errors");
    if (process.env.NODE_ENV === "development") {
      console.log(e);
    }
  };

  const errorHandler = props.onError || onError;

  return (
    <F {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit, errorHandler)}
        className={"space-y-8"}
      >
        {props.children}
      </form>
    </F>
  );
}

type FormComponentType<TFormValues extends FieldValues> =
  ForwardRefExoticComponent<Props<TFormValues> & RefAttributes<FormRef>> & {
  Numeric: typeof NumberField;
  Boolean: typeof BooleanField;
  Text: typeof TextField;
};

// Usage: create a generic form with components
function createForm<TFormValues extends FieldValues>(): FormComponentType<TFormValues> {
  const Form = forwardRef<FormRef, Props<TFormValues>>(FormBase) as FormComponentType<TFormValues>;

  Form.Numeric = NumberField;
  Form.Boolean = BooleanField;
  Form.Text = TextField;

  return Form;
}

export default createForm;
