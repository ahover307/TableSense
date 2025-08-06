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

type NumberFieldProps<T extends FieldValues> = {
  name: Path<T>;
  label: string;
  isRequired?: boolean;
  placeholder?: number;
  description?: string;
  disabled?: boolean;
  className?: string;
};

export function NumberField<T extends FieldValues>(props: NumberFieldProps<T>) {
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
                placeholder={props.placeholder?.toString()}
                type={'number'}
                disabled={props.disabled}
                {...field}
                value={field.value ?? ''}
                onChange={(e) => {
                  const value = parseInt(e.target.value);
                  // NaN is an invalid value, must convert to undefined
                  // to clear the field
                  field.onChange(isNaN(value) ? undefined : value);
                }}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  );
}
