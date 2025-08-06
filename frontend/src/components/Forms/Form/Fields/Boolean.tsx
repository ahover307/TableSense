import { Control, FieldValues, Path, useFormContext } from "react-hook-form";
import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Checkbox } from '@/components/ui/checkbox';

type BooleanFieldProps<T extends FieldValues> = {
  name: Path<T>;
  label: string;
  default?: boolean;
  description?: string;
  disabled?: boolean;
  className?: string;
};

export function BooleanField<T extends FieldValues>(props: BooleanFieldProps<T>) {
  const { control } = useFormContext();

  return (
    <div className={props.className}>
      <FormField
        name={props.name}
        control={control}
        render={({ field }) => (
          <FormItem className={'flex flex-row align-middle'}>
            <FormControl>
              <Checkbox
                disabled={props.disabled}
                checked={field.value}
                onCheckedChange={field.onChange}
              />
            </FormControl>
            <FormLabel className={'ml-2'}>{props.label}</FormLabel>
            {props.description && <FormDescription>{props.description}</FormDescription>}
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  );
}
