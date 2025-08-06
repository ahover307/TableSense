import { Control, FieldValues, Path, useFormContext } from "react-hook-form";
import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { HTMLInputTypeAttribute } from "react";

type TextFieldProps<T extends FieldValues> = {
  name: Path<T>;
  label: string;
  type?: HTMLInputTypeAttribute;
  isRequired?: boolean;
  placeholder?: string;
  description?: string;
  className?: string;
  disabled?: boolean;
};

export function TextField<T extends FieldValues>(props: TextFieldProps<T>) {
  const { control } = useFormContext();

  return (
    <div className={props.className}>
      <FormField
        name={props.name}
        control={control}
        render={({ field }) => (
          <FormItem>
            <FormLabel className={'flex'}>
              {props.label}
              {props.isRequired && <div className={'ml-2 text-red-500'}>*</div>}
            </FormLabel>
            {props.description && (
              <FormDescription className={'ml-2'}>{props.description}</FormDescription>
            )}
            <FormControl>
              <Input
                type={props.type}
                disabled={props.disabled}
                placeholder={props.placeholder}
                {...field}
                defaultValue={field.value ?? ''}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  );
}
